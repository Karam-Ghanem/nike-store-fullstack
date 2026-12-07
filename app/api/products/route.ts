import authOptions from "@/app/auth/authOptions";
import { getPageSize } from "@/app/helperMethod";
import { checkRateLimit, generalRateLimit, getClientIp } from "@/lib/ratelimit";
import prisma from "@/prisma/client";
import { Category, Gender } from "@prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { z } from 'zod'

export const productStockSchema = z.object({
    sizeId: z.number().int().positive(),
    quantity: z.number().int("must be integer number ").min(0, "can not be less than 0"),
});

export const createProductSchema = z.object({
    name: z.string()
        .min(1, "Name cannot be empty")
        .max(255, "Name must not exceed 255 characters"),

    description: z.string()
        .max(65535, "Description is too long"),

    price: z.number()
        .positive("Price must be bigger than 0")
        .refine((val) => Number(val.toFixed(2)) === val, {
            message: "Price must not exceed two decimal places",
        }),

    image: z.string()
        .url("Invalid URL")
        .max(255, "Image URL is too long"),

    gender: z.enum(Gender, {
        message: "Select From Gender Menu"
    }),

    category: z.enum(Category, {
        message: "Select From Category Menu"
    }),

    stocks: z.array(productStockSchema)
        .min(1, "At least one size and stock must be added to the product."),
});

export const editProductSchema = createProductSchema
    .partial()
    .extend({
        isArchived: z.boolean().optional(),
        stocks: z.array(productStockSchema).optional(),
    });


export async function POST(request: NextRequest) {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
        return NextResponse.json({ error: "UnAuthorized" }, { status: 401 })
    }

    const currentUser = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: { id: true, role: true },
    })

    if (!currentUser) {
        return NextResponse.json({ error: "UnAuthorized" }, { status: 401 })
    }

    if (currentUser.role !== "ADMIN" && currentUser.role !== "SUPERUSER") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    let body: unknown
    try {
        body = await request.json()
    } catch {
        return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
    }

    const validation = createProductSchema.safeParse(body)
    if (!validation.success) {
        return NextResponse.json(
            { error: validation.error.format() },
            { status: 400 }
        )
    }

    const { name, description, price, gender, category, image, stocks } = validation.data

    const newProduct = await prisma.product.create({
        data: {
            name,
            description,
            price,
            gender,
            category,
            image,
            stocks: {
                create: stocks,
            },
        },
        include: {
            stocks: true,
        },
    })
    await invalidateProductsCache()
    return NextResponse.json(newProduct, { status: 201 })
}


import {
    buildProductsCacheKey,
    getFromCache,
    getProductsCacheVersion,
    invalidateProductsCache,
    setInCache,
} from "@/lib/cache";

interface SearchProductItem {
    id: number;
    name: string;
    price: number;
    image: string;
}

interface SearchCachePayload {
    products: SearchProductItem[];
    itemCount: number;
}

interface ListCachePayload {
    products: Array<Record<string, unknown>>;
    itemCount: number;
}

export async function GET(request: NextRequest) {
    const ip = getClientIp(request);
    const rateLimitResponse = await checkRateLimit(
        generalRateLimit,
        `products:${ip}`
    );
    if (rateLimitResponse) {
        return rateLimitResponse;
    }

    const searchParams = request.nextUrl.searchParams;

    const rawPage = parseInt(searchParams.get("page") || "1", 10);
    const page = isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
    const pageSize = await getPageSize("Products");

    const categoryParam = searchParams.get("category");
    const validationCategory =
        categoryParam && Object.values(Category).includes(categoryParam as Category)
            ? (categoryParam as Category)
            : undefined;

    const genderParam = searchParams.get("gender");
    const validationGender =
        genderParam && Object.values(Gender).includes(genderParam as Gender)
            ? (genderParam as Gender)
            : undefined;

    const search = searchParams.get("search")?.trim() || "";

    const version = await getProductsCacheVersion();

    const baseWhere = {
        isArchived: false,
        ...(validationCategory && { category: validationCategory }),
        ...(validationGender && { gender: validationGender }),
    };

    if (search) {
        const searchCacheKey = buildProductsCacheKey(version, {
            mode: "search",
            page,
            pageSize,
            category: validationCategory,
            gender: validationGender,
            search,
        });

        const cachedSearch = await getFromCache<SearchCachePayload>(searchCacheKey);
        if (cachedSearch) {
            return NextResponse.json(cachedSearch, { status: 200 });
        }

        const searchWhere = {
            ...baseWhere,
            name: {
                contains: search,
                mode: "insensitive" as const,
            },
        };

        const [products, itemCount] = await Promise.all([
            prisma.product.findMany({
                where: searchWhere,
                take: 5,
                orderBy: { createdAt: "desc" },
                select: {
                    id: true,
                    name: true,
                    price: true,
                    image: true,
                },
            }),
            prisma.product.count({ where: searchWhere }),
        ]);

        const payload: SearchCachePayload = { products, itemCount };
        await setInCache(searchCacheKey, payload, 60);

        return NextResponse.json(payload, { status: 200 });
    }

    const listCacheKey = buildProductsCacheKey(version, {
        mode: "list",
        page,
        pageSize,
        category: validationCategory,
        gender: validationGender,
    });

    let publicPayload = await getFromCache<ListCachePayload>(listCacheKey);

    if (!publicPayload) {
        const [products, itemCount] = await Promise.all([
            prisma.product.findMany({
                where: baseWhere,
                skip: (page - 1) * pageSize,
                take: pageSize,
                orderBy: { createdAt: "desc" },
                include: {
                    discountProcess: true,
                },
            }),
            prisma.product.count({ where: baseWhere }),
        ]);

        publicPayload = {
            products: products as unknown as Array<Record<string, unknown>>,
            itemCount,
        };

        await setInCache(listCacheKey, publicPayload, 60);
    }

    const session = await getServerSession(authOptions);
    const currentUser = session?.user?.email
        ? await prisma.user.findUnique({
            where: { email: session.user.email },
            select: { id: true },
        })
        : null;

    if (!currentUser) {
        return NextResponse.json(publicPayload, { status: 200 });
    }

    const productIds = publicPayload.products
        .map((p) => Number(p.id))
        .filter((id) => Number.isInteger(id));

    if (productIds.length === 0) {
        return NextResponse.json(publicPayload, { status: 200 });
    }

    const [userFavorites, userCarts] = await Promise.all([
        prisma.favorite.findMany({
            where: {
                userId: currentUser.id,
                productId: { in: productIds },
            },
        }),
        prisma.cart.findMany({
            where: {
                userId: currentUser.id,
                productId: { in: productIds },
            },
        }),
    ]);

    const enrichedProducts = publicPayload.products.map((productItem) => {
        const productId = Number(productItem.id);
        return {
            ...productItem,
            favorites: userFavorites.filter((fav) => fav.productId === productId),
            carts: userCarts.filter((cartItem) => cartItem.productId === productId),
        };
    });

    return NextResponse.json(
        {
            products: enrichedProducts,
            itemCount: publicPayload.itemCount,
        },
        { status: 200 }
    );
}