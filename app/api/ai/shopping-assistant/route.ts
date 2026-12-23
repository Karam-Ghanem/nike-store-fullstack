import { NextRequest, NextResponse } from "next/server";
import { Category, Gender } from "@prisma/client";
import { getGeminiClient, GEMINI_MODEL } from "@/lib/gemini";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";
import { unauthorized } from "../../HelpedMethod/helpedMethod";

const CATEGORIES = Object.values(Category);
const GENDERS = Object.values(Gender);

type ExtractedFilters = {
    category: Category | null;
    gender: Gender | null;
    maxPrice: number | null;
    onlyDiscounted: boolean;
    size: string | null;
    keywords: string[];
};

const DEFAULT_FILTERS: ExtractedFilters = {
    category: null,
    gender: null,
    maxPrice: null,
    onlyDiscounted: false,
    size: null,
    keywords: [],
};

type ProductWhereClause = NonNullable<
    NonNullable<Parameters<typeof prisma.product.findMany>[0]>["where"]
>;

const productSelect = {
    id: true,
    name: true,
    description: true,
    price: true,
    oldPrice: true,
    isDiscounted: true,
    category: true,
    gender: true,
    image: true,
    stocks: {
        where: { quantity: { gt: 0 } },
        select: { quantity: true, size: { select: { value: true } } },
    },
} as const;

type AssistantProductRow = {
    id: number;
    name: string;
    description: string | null;
    price: number;
    oldPrice: number | null;
    isDiscounted: boolean | null;
    category: Category;
    gender: Gender;
    image: string;
    stocks: { quantity: number; size: { value: string } }[];
};

function normalizeGreetingText(text: string): string {
    return text
        .toLowerCase()
        .replace(/[إأآا]/g, "ا")
        .replace(/ى/g, "ي")
        .replace(/ة/g, "ه")
        .replace(/[\u064B-\u065F\u0670]/g, "")
        .replace(/[!?؟.,،؛:()'"*~`@#$%^&*_\-+=\\/[\]{}|<>]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function getGreetingReply(message: string): string | null {
    const normalized = normalizeGreetingText(message);
    if (!normalized) return null;

    // إذا الرسالة تحتوي كلمات تسوق/بحث واضحة، نكمل للـ RAG ولا نعتبرها تحية فقط
    const shoppingHints = [
        "حذاء",
        "بوط",
        "صباط",
        "كوتشي",
        "شوز",
        "جري",
        "ركض",
        "سله",
        "تدريب",
        "خصم",
        "تخفيض",
        "عروض",
        "سعر",
        "مقاس",
        "قياس",
        "رجالي",
        "نسائي",
        "اطفال",
        "shoe",
        "shoes",
        "sneaker",
        "sneakers",
        "running",
        "basketball",
        "discount",
        "sale",
        "price",
        "size",
    ];
    if (shoppingHints.some((word) => normalized.includes(word))) {
        return null;
    }

    if (
        normalized.includes("السلام عليكم") ||
        normalized.includes("وعليكم السلام") ||
        normalized.includes("سلام عليكم")
    ) {
        return "وعليكم السلام ورحمة الله وبركاته! أهلاً بك في متجر Nike، كيف بقدر ساعدك اليوم تلاقي الحذاء أو المقاس المناسب؟";
    }

    if (
        normalized.includes("صباح الخير") ||
        normalized.includes("صباح النور") ||
        normalized.includes("يسعد صباحك") ||
        normalized.includes("good morning")
    ) {
        return "صباح النور والسرور! أهلاً بك، شو نوع الحذاء أو الفئة اللي حابب تشوفها اليوم؟";
    }

    if (
        normalized.includes("مساء الخير") ||
        normalized.includes("مساء النور") ||
        normalized.includes("يسعد مساك") ||
        normalized.includes("good evening") ||
        normalized.includes("good afternoon")
    ) {
        return "مساء الخير! أهلاً بك في مساعد Nike الذكي، قولي شو طلبك أو ميزانيتك وراح رشّحلك الأنسب.";
    }

    const greetingPatterns = [
        /^(مرحبا|مرحبتين|اهلا|اهلين|هلا|هلو|يا هلا|اهلا وسهلا|حياك|الله يحييك)(\s|$)/,
        /^(كيفك|كيف حالك|كيف صحتك|كيف امورك|كيفك اليوم|شو اخبارك|شو الاخبار|كيف الوضع|طمني عنك|كيفك يا معلم|كيفك خيي|كيفك اختي)(\s|$)/,
        /^(يعطيك العافيه|الله يعطيك العافيه|يسعدك|تسلم|شكرا|شكراً|مشكور|ممنون|تمام|ماشي الحال|باي|مع السلامه)(\s|$)/,
        /^(hi|hello|hey|yo|sup|whats up|what s up|how are you|how r u|thanks|thank you|bye)(\s|$)/,
    ];

    const words = normalized.split(" ");
    const isShortSmallTalk =
        words.length <= 6 && greetingPatterns.some((re) => re.test(normalized));

    if (!isShortSmallTalk) return null;

    if (normalized.includes("شكرا") || normalized.includes("تسلم") || normalized.includes("مشكور") || normalized.includes("thank")) {
        return "العفو ولو! بأي وقت، إذا بدك تبحث عن حذاء، مقاس معين، أو منتجات عليها خصم أنا جاهز.";
    }

    if (normalized.includes("باي") || normalized.includes("مع السلامه") || normalized.includes("bye")) {
        return "مع السلامة! نتشرف بزيارتك دائماً في متجر Nike.";
    }

    return "أهلاً بك! الحمد لله تمام، كيف بقدر ساعدك اليوم؟ اكتبلي الفئة، المقاس، أو الميزانية اللي بدك ياها.";
}

async function extractFilters(message: string): Promise<ExtractedFilters> {
    if (!process.env.GEMINI_API_KEY) return DEFAULT_FILTERS;

    const prompt = `
    Extract shopping search filters from the user's message (Arabic or English).
    Return ONLY valid JSON matching this exact shape:
    {
    "category": one of ${JSON.stringify(CATEGORIES)} or null,
    "gender": one of ${JSON.stringify(GENDERS)} or null,
    "maxPrice": number or null,
    "onlyDiscounted": boolean,
    "size": string or null,
    "keywords": string[] (up to 4 short English/Arabic words describing comfort, color, style, use)
    }
    User message: ${JSON.stringify(message)}
    `;

    try {
        const ai = getGeminiClient();
        const res = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                temperature: 0.1,
            },
        });

        const raw = res.text ?? "{}";
        const parsed = JSON.parse(raw) as Partial<ExtractedFilters>;

        return {
            category:
                parsed.category && CATEGORIES.includes(parsed.category)
                    ? parsed.category
                    : null,
            gender:
                parsed.gender && GENDERS.includes(parsed.gender) ? parsed.gender : null,
            maxPrice:
                typeof parsed.maxPrice === "number" &&
                    Number.isFinite(parsed.maxPrice) &&
                    parsed.maxPrice > 0
                    ? parsed.maxPrice
                    : null,
            onlyDiscounted: Boolean(parsed.onlyDiscounted),
            size:
                typeof parsed.size === "string" && parsed.size.trim()
                    ? parsed.size.trim()
                    : null,
            keywords: Array.isArray(parsed.keywords)
                ? parsed.keywords
                    .filter((k): k is string => typeof k === "string")
                    .slice(0, 4)
                : [],
        };
    } catch (error) {
        console.error("extractFilters error:", error);
        return DEFAULT_FILTERS;
    }
}

function scoreProduct(
    product: AssistantProductRow,
    filters: ExtractedFilters
): number {
    let score = 0;

    if (filters.category && product.category === filters.category) score += 10;
    if (filters.gender && product.gender === filters.gender) score += 5;
    if (filters.onlyDiscounted && product.isDiscounted) score += 4;

    if (filters.maxPrice !== null) {
        const effectivePrice =
            product.isDiscounted && typeof product.oldPrice === "number"
                ? Math.min(product.price, product.oldPrice)
                : product.price;
        if (effectivePrice <= filters.maxPrice) score += 6;
    }

    const haystack =
        `${product.name} ${product.description ?? ""} ${product.category}`.toLowerCase();
    for (const kw of filters.keywords) {
        const term = kw.trim().toLowerCase();
        if (term && haystack.includes(term)) score += 3;
    }

    return score;
}

function stripMarkdownBold(text: string): string {
    return text.replace(/\*\*/g, "").trim();
}

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return unauthorized();
        }
        const body = await req.json();
        const message =
            typeof body?.message === "string" ? body.message.trim() : "";

        if (!message) {
            return NextResponse.json(
                { error: "Message is required" },
                { status: 400 }
            );
        }

        const greetingReply = getGreetingReply(message);
        if (greetingReply) {
            return NextResponse.json({
                reply: greetingReply,
                filters: DEFAULT_FILTERS,
                isFallback: false,
                products: [],
            });
        }

        const filters = await extractFilters(message);

        const baseConditions: ProductWhereClause[] = [
            { OR: [{ isArchived: false }, { isArchived: null }] },
            filters.category ? { category: filters.category } : {},
            filters.gender ? { gender: filters.gender } : {},
            filters.onlyDiscounted ? { isDiscounted: true } : {},
            filters.maxPrice !== null ? { price: { lte: filters.maxPrice } } : {},
            filters.size
                ? {
                    stocks: {
                        some: {
                            quantity: { gt: 0 },
                            size: { value: filters.size },
                        },
                    },
                }
                : {},
        ];

        let products = (await prisma.product.findMany({
            where: { AND: baseConditions },
            take: 18,
            orderBy: { createdAt: "desc" },
            select: productSelect,
        })) as AssistantProductRow[];

        let isFallback = false;

        // توسيع مضبوط فقط إذا ما في نتائج مطابقة: نحافظ على maxPrice والـ gender إن وُجد
        if (
            products.length === 0 &&
            (filters.category || filters.size || filters.onlyDiscounted)
        ) {
            const relaxedConditions: ProductWhereClause[] = [
                { OR: [{ isArchived: false }, { isArchived: null }] },
                filters.gender ? { gender: filters.gender } : {},
                filters.maxPrice !== null
                    ? { price: { lte: filters.maxPrice } }
                    : {},
            ];

            products = (await prisma.product.findMany({
                where: { AND: relaxedConditions },
                take: 12,
                orderBy: { createdAt: "desc" },
                select: productSelect,
            })) as AssistantProductRow[];
            isFallback = products.length > 0;
        }

        const rankedProducts = [...products]
            .sort((a, b) => scoreProduct(b, filters) - scoreProduct(a, filters))
            .slice(0, 6);

        const candidatesForAi = rankedProducts.map((p) => ({
            id: p.id,
            name: p.name,
            price: p.price,
            oldPrice: p.oldPrice,
            isDiscounted: p.isDiscounted,
            category: p.category,
            gender: p.gender,
            description: p.description?.slice(0, 120) ?? "",
            availableSizes: p.stocks.map((s) => s.size.value),
        }));

        let reply =
            candidatesForAi.length > 0
                ? isFallback
                    ? "ما لقيت تطابق تام لنفس الفئة/المقاس، وهاي أقرب الخيارات المتوفرة ضمن ميزانيتك:"
                    : "هاي أقرب المنتجات المتوفرة حالياً في المتجر حسب طلبك:"
                : "ما لقيت منتجات مطابقة تماماً لهالفلاتر حالياً، جرّب غيّر المقاس أو السعر.";

        if (process.env.GEMINI_API_KEY && candidatesForAi.length > 0) {
            try {
                const ai = getGeminiClient();
                const replyRes = await ai.models.generateContent({
                    model: GEMINI_MODEL,
                    contents: JSON.stringify({
                        userRequest: message,
                        appliedFilters: filters,
                        isFallback,
                        products: candidatesForAi,
                    }),
                    config: {
                        temperature: 0.2,
                        systemInstruction: `
        You are a strict Nike store shopping assistant.
        - Reply in the same language as the user (Arabic if Arabic).
        - You may ONLY mention products, prices, categories, and sizes that exist verbatim in PRODUCTS.
        - Never invent or substitute product names or prices from memory.
        - Do not use markdown asterisks (**).
        - Keep it to 2-4 concise sentences.
        - If isFallback is true, briefly note that these are the closest available matches.
        `,
                    },
                });

                const cleaned = replyRes.text
                    ? stripMarkdownBold(replyRes.text)
                    : "";
                if (cleaned) {
                    reply = cleaned;
                }
            } catch (error) {
                console.error("reply generation error:", error);
            }
        }

        return NextResponse.json({
            reply,
            filters,
            isFallback,
            products: rankedProducts,
        });
    } catch (error) {
        console.error("shopping-assistant error:", error);
        return NextResponse.json(
            { error: "Failed to process shopping request" },
            { status: 500 }
        );
    }
}
