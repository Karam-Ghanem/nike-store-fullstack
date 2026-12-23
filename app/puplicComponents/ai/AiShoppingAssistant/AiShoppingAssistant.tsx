"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    Badge,
    Box,
    Button,
    Flex,
    HStack,
    Image,
    Input,
    Spinner,
    Text,
    VStack,
} from "@chakra-ui/react";
import { useSession } from "next-auth/react";
type AssistantStock = {
    quantity: number;
    size: { value: string };
};

type AssistantProduct = {
    id: number;
    name: string;
    price: number;
    oldPrice?: number | null;
    isDiscounted?: boolean | null;
    image: string;
    category: string;
    gender: string;
    stocks?: AssistantStock[];
};

type ChatMessage = {
    id: string;
    role: "user" | "assistant";
    text: string;
    products?: AssistantProduct[];
};

const QUICK_PROMPTS = [
    "بوط للسلة مريح للرجال",
    "أحذية جري خفيفة",
    "منتجات عليها خصم",
];
export default function AiShoppingAssistant() {
    const { status } = useSession();

    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: "welcome",
            role: "assistant",
            text: "أهلاً بك في مساعد Nike الذكي. اكتبلي شو نوع الحذاء أو المقاس أو الميزانية يلي بدك ياها وراح رشّحلك الأنسب من المتجر.",
        },
    ]);

    const msgIdRef = useRef(0);
    const endRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading, isOpen]);

    if (status !== "authenticated") {
        return null;
    }

    async function sendMessage(text: string) {
        const trimmed = text.trim();
        if (!trimmed || loading) return;

        if (status !== "authenticated") {
            setMessages((prev) => [
                ...prev,
                {
                    id: `auth-${++msgIdRef.current}`,
                    role: "assistant",
                    text: "يلزم تسجيل الدخول لاستخدام المساعد الذكي.",
                },
            ]);
            return;
        }

        const userMsg: ChatMessage = {
            id: `u-${++msgIdRef.current}`,
            role: "user",
            text: trimmed,
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setLoading(true);




        try {
            const res = await fetch("/api/ai/shopping-assistant", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: trimmed }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data?.error || "Request failed");
            }

            const assistantMsg: ChatMessage = {
                id: `a-${++msgIdRef.current}`,
                role: "assistant",
                text: data.reply || "هاي أقرب الخيارات المتوفرة:",
                products: Array.isArray(data.products) ? data.products : [],
            };

            setMessages((prev) => [...prev, assistantMsg]);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    id: `err-${++msgIdRef.current}`,
                    role: "assistant",
                    text: "صار خطأ مؤقت أثناء البحث، جرّب مرة ثانية.",
                },
            ]);
        } finally {
            setLoading(false);
        }
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        sendMessage(input);
    }

    return (
        <Box
            position="fixed"
            bottom={{ base: "2", sm: "4" }}
            left={{ base: "2", sm: "4" }}
            zIndex="9999"
            dir="rtl"
            maxW={{ base: "calc(100vw - 16px)", sm: "390px" }}
        >
            {!isOpen ? (
                <Button
                    onClick={() => setIsOpen(true)}
                    bgGradient="to-l"
                    gradientFrom="purple.700"
                    gradientTo="purple.500"
                    color="white"
                    rounded="full"
                    px={{ base: "3.5", sm: "5" }}
                    h={{ base: "10", sm: "12" }}
                    fontSize={{ base: "xs", sm: "sm" }}
                    fontWeight="semibold"
                    shadow="xl"
                    whiteSpace="nowrap"
                    _hover={{
                        bgGradient: "to-l",
                        gradientFrom: "purple.800",
                        gradientTo: "purple.600",
                        transform: "translateY(-2px)",
                    }}
                    transition="all 0.2s"
                >
                    <HStack gap="2">
                        <Box w="2" h="2" rounded="full" bg="purple.200" flexShrink={0} />
                        <Text display={{base:'none',sm:'block'}}>Ai Shopping Assistant</Text>
                        <Text display={{ base:'block',sm:'none'}}>Ai</Text>
                    </HStack>
                </Button>
            ) : (
                <Flex
                    direction="column"
                    w={{ base: "calc(100vw - 16px)", sm: "375px", md: "390px" }}
                    h={{ base: "calc(100dvh - 16px)", sm: "540px" }}
                    maxH="calc(100dvh - 16px)"
                    bg="white"
                    borderWidth="1px"
                    borderColor="purple.200"
                    rounded={{ base: "2xl", sm: "3xl" }}
                    overflow="hidden"
                    shadow="2xl"
                >
                    {/* Header */}
                    <Flex
                        align="center"
                        justify="space-between"
                        gap="2"
                        px={{ base: "3", sm: "4" }}
                        py={{ base: "2.5", sm: "3" }}
                        bgGradient="to-l"
                        gradientFrom="purple.700"
                        gradientTo="purple.500"
                        color="white"
                        flexShrink={0}
                    >
                        <HStack gap="2" minW="0">
                            <Flex
                                align="center"
                                justify="center"
                                w="7"
                                h="7"
                                rounded="full"
                                bg="whiteAlpha.250"
                                fontSize="xs"
                                fontWeight="bold"
                                flexShrink={0}
                            >
                                AI
                            </Flex>
                            <Box minW="0">
                                <Text fontSize={{ base: "xs", sm: "sm" }} fontWeight="semibold" truncate>
                                    مساعد Nike الذكي
                                </Text>
                                <Text fontSize="10px" color="purple.100" truncate>
                                    بحث ذكي من مخزون المتجر
                                </Text>
                            </Box>
                        </HStack>

                        <Button
                            size="xs"
                            variant="ghost"
                            color="purple.100"
                            flexShrink={0}
                            whiteSpace="nowrap"
                            px="2"
                            _hover={{ color: "white", bg: "whiteAlpha.200" }}
                            onClick={() => setIsOpen(false)}
                        >
                            إغلاق ✕
                        </Button>
                    </Flex>

                    {/* Messages */}
                    <VStack
                        flex="1"
                        minH="0"
                        align="stretch"
                        gap="2.5"
                        overflowY="auto"
                        p={{ base: "2.5", sm: "3.5" }}
                        bg="purple.50/40"
                    >
                        {messages.map((msg) => (
                            <Flex
                                key={msg.id}
                                direction="column"
                                align={msg.role === "user" ? "flex-start" : "flex-end"}
                                w="full"
                            >
                                <Box
                                    maxW={{ base: "92%", sm: "86%" }}
                                    px="3"
                                    py="2"
                                    fontSize={{ base: "xs", sm: "sm" }}
                                    lineHeight="tall"
                                    rounded="2xl"
                                    borderBottomRightRadius={msg.role === "user" ? "md" : "2xl"}
                                    borderBottomLeftRadius={msg.role === "assistant" ? "md" : "2xl"}
                                    bg={msg.role === "user" ? "purple.600" : "white"}
                                    color={msg.role === "user" ? "white" : "gray.900"}
                                    borderWidth={msg.role === "assistant" ? "1px" : "0"}
                                    borderColor="purple.100"
                                    shadow="xs"
                                    wordBreak="break-word"
                                >
                                    {msg.text}
                                </Box>

                                {msg.products && msg.products.length > 0 && (
                                    <VStack w="full" gap="2" mt="2" align="stretch">
                                        {msg.products.slice(0, 4).map((p) => {
                                            const sizes = p.stocks?.map((s) => s.size.value).slice(0, 4) ?? [];
                                            return (
                                                <Box
                                                    key={p.id}
                                                    asChild
                                                    bg="white"
                                                    borderWidth="1px"
                                                    borderColor="purple.100"
                                                    rounded="2xl"
                                                    p="2"
                                                    transition="all 0.15s"
                                                    _hover={{ borderColor: "purple.500", shadow: "md" }}
                                                >
                                                    <Link href={`/products/${p.id}`} onClick={() => setIsOpen(false)}>
                                                        <HStack gap="2.5" align="center" w="full">
                                                            <Image
                                                                src={p.image}
                                                                alt={p.name}
                                                                boxSize={{ base: "12", sm: "14" }}
                                                                rounded="xl"
                                                                objectFit="cover"
                                                                bg="purple.50"
                                                                flexShrink={0}
                                                            />
                                                            <Box flex="1" minW="0">
                                                                <Text fontSize="xs" fontWeight="semibold" color="gray.900" lineClamp={1}>
                                                                    {p.name}
                                                                </Text>
                                                                <Text fontSize="10px" color="gray.500" truncate>
                                                                    {p.category} • {p.gender}
                                                                </Text>
                                                                {sizes.length > 0 && (
                                                                    <Text fontSize="10px" color="gray.400" lineClamp={1}>
                                                                        المقاسات: {sizes.join("، ")}
                                                                    </Text>
                                                                )}
                                                                <HStack gap="1.5" mt="0.5" align="center" flexWrap="wrap">
                                                                    <Text fontSize="xs" fontWeight="bold" color="purple.700">
                                                                        ${p.price}
                                                                    </Text>
                                                                    {p.isDiscounted && p.oldPrice ? (
                                                                        <Text fontSize="10px" color="gray.400" textDecoration="line-through">
                                                                            ${p.oldPrice}
                                                                        </Text>
                                                                    ) : null}
                                                                    {p.isDiscounted ? (
                                                                        <Badge colorPalette="purple" variant="subtle" fontSize="10px">
                                                                            خصم
                                                                        </Badge>
                                                                    ) : null}
                                                                </HStack>
                                                            </Box>
                                                        </HStack>
                                                    </Link>
                                                </Box>
                                            );
                                        })}
                                    </VStack>
                                )}
                            </Flex>
                        ))}

                        {messages.length === 1 && !loading && (
                            <Flex wrap="wrap" gap="1.5" pt="1" w="full">
                                {QUICK_PROMPTS.map((q) => (
                                    <Button
                                        key={q}
                                        size="2xs"
                                        variant="outline"
                                        rounded="full"
                                        bg="white"
                                        color="purple.700"
                                        borderColor="purple.200"
                                        whiteSpace="nowrap"
                                        _hover={{ borderColor: "purple.500", bg: "purple.50" }}
                                        onClick={() => sendMessage(q)}
                                    >
                                        {q}
                                    </Button>
                                ))}
                            </Flex>
                        )}

                        {loading && (
                            <HStack
                                alignSelf="flex-end"
                                bg="white"
                                borderWidth="1px"
                                borderColor="purple.100"
                                rounded="2xl"
                                px="3"
                                py="2"
                                gap="2"
                                shadow="xs"
                            >
                                <Spinner size="xs" color="purple.600" />
                                <Text fontSize="xs" color="gray.500">
                                    جاري البحث في المتجر...
                                </Text>
                            </HStack>
                        )}

                        <div ref={endRef} />
                    </VStack>

                    {/* Input */}
                    <Box
                        as="form"
                        onSubmit={handleSubmit}
                        p="2.5"
                        bg="white"
                        borderTopWidth="1px"
                        borderColor="purple.100"
                        flexShrink={0}
                    >
                        <HStack gap="2" w="full">
                            <Input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="اكتب طلبك هنا..."
                                bg="purple.50/50"
                                borderColor="purple.200"
                                rounded="full"
                                fontSize={{ base: "xs", sm: "sm" }}
                                minW="0"
                                flex="1"
                                _focus={{ bg: "white", borderColor: "purple.500" }}
                            />
                            <Button
                                type="submit"
                                bg="purple.600"
                                color="white"
                                rounded="full"
                                px="3.5"
                                fontSize={{ base: "xs", sm: "sm" }}
                                flexShrink={0}
                                whiteSpace="nowrap"
                                disabled={loading || !input.trim()}
                                _hover={{ bg: "purple.700" }}
                            >
                                إرسال
                            </Button>
                        </HStack>
                    </Box>
                </Flex>
            )}
        </Box>
    );
}
