'use client'
import { Badge, Box, Button, Card, HStack, SimpleGrid } from "@chakra-ui/react"
import Image from "next/image"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { Category } from "@prisma/client"
import axios from "axios"
import { useSearchParams } from "next/navigation"
import { Product } from "../products/ProductsData"
import ProductGridSkeleton from "../products/ProductGridSkeleton"
import MainTitle from "./MainTitle"
import Pagination from "./Pagination"
import { useSession } from "next-auth/react"
import PriceComponent from "./PriceComponent"
import ProductCardBTNS from "./ProductCardBTNS"

interface Props {
    ActualProducts?: Product[]
    isRelatedProducts?: boolean
    productCategory?: Category
    isInLandingPage?: boolean
    pageSize?: number
}

const ProductsGrid = ({
    ActualProducts,
    isRelatedProducts,
    productCategory,
    isInLandingPage,
    pageSize,
}: Props) => {
    const { data: session } = useSession()

    const searchParams = useSearchParams()
    const categoryFilter = searchParams.get("category")
    const genderFilter = searchParams.get("gender")
    const page = searchParams.get("page")

    const isDefaultFirstPage = !categoryFilter && !genderFilter && !page

    const { data: responseData, isLoading } = useQuery<{ products: Product[]; itemCount: number }>({
        initialData: isDefaultFirstPage
            ? { products: ActualProducts || [], itemCount: ActualProducts?.length || 0 }
            : undefined,
        queryKey: ["products", categoryFilter, genderFilter, page],
        queryFn: async () => {
            const params = new URLSearchParams()
            if (categoryFilter) params.append("category", categoryFilter)
            if (genderFilter) params.append("gender", genderFilter)
            if (page) params.append("page", page.toString())
            const url = params.toString() ? `/api/products?${params.toString()}` : "/api/products"
            const res = await axios.get(url)
            return res.data
        },
        staleTime: 0,
        retry: 3,
    })

    const itemCount = responseData?.itemCount
    const products = responseData?.products || []

    const relatedProducts = products?.filter((relproduct) => relproduct.category == productCategory)
    const showedProducts = isRelatedProducts ? relatedProducts : products

    if (isLoading) return <ProductGridSkeleton skeletonCount={10} />

    if (showedProducts.length < 1) return <MainTitle title="No matching products found" />

    return (
        <Box w="full">
            <Link href="/products">
                <Button
                    bg="#6c14d0"
                    color="white"
                    rounded="full"
                    px={6}
                    size={{ base: "sm", sm: "md", md: "lg" }}
                    marginBottom={{ base: 6, sm: 8 }}
                    shadow="sm"
                    transition="all 0.2s"
                    _hover={{ bg: "#570fb0", shadow: "md", transform: "translateY(-1px)" }}
                >
                    Show All Products
                </Button>
            </Link>

            {!isInLandingPage && (
                <Pagination
                    itemCount={itemCount!}
                    pageSize={pageSize!}
                />
            )}

            <SimpleGrid
                columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }}
                gap={{ base: 4, sm: 5, md: 6 }}
            >
                {showedProducts?.map((product, index) => {
                    if (isInLandingPage && index >= 3) return null
                    const IsInFavoriteUser = Boolean(
                        session?.user?.id &&
                        product.favorites?.some((favorite) => favorite.productId === product.id)
                    )

                    return (
                        <Card.Root
                            key={product.id}
                            w="full"
                            maxW="sm"
                            mx="auto"
                            overflow="hidden"
                            rounded="2xl"
                            borderWidth="1.5px"
                            borderColor={IsInFavoriteUser ? "pink.300" : "purple.100"}
                            bg={IsInFavoriteUser ? "pink.50" : "white"}
                            shadow="sm"
                            cursor="pointer"
                            display="flex"
                            flexDirection="column"
                            transition="all 0.25s ease"
                            _hover={{
                                borderColor: IsInFavoriteUser ? "pink.400" : "purple.300",
                                shadow: "lg",
                                transform: "translateY(-4px)",
                            }}
                        >
                            <Link href={`/products/${product.id}`}>
                                <Box
                                    w="full"
                                    bg={IsInFavoriteUser ? "pink.100/50" : "gray.50"}
                                    overflow="hidden"
                                    borderBottomWidth="1px"
                                    borderColor={IsInFavoriteUser ? "pink.200" : "purple.50"}
                                >
                                    <Image
                                        src={product.image || "/LandingPage/landingPagShoese.png"}
                                        alt={product.name}
                                        width={250}
                                        height={200}
                                        style={{ width: "100%", height: "auto" }}
                                    />
                                </Box>
                            </Link>

                            <Card.Body p="4" gap="2.5" flex="1">
                                <HStack gap="2" flexWrap="wrap">
                                    <Badge
                                        colorPalette="purple"
                                        variant="subtle"
                                        rounded="md"
                                        px="2"
                                        fontSize="xs"
                                    >
                                        {product.category}
                                    </Badge>
                                    <Badge
                                        colorPalette="gray"
                                        variant="subtle"
                                        rounded="md"
                                        px="2"
                                        fontSize="xs"
                                    >
                                        {product.gender}
                                    </Badge>
                                    {IsInFavoriteUser && (
                                        <Badge
                                            colorPalette="pink"
                                            variant="solid"
                                            rounded="md"
                                            px="2"
                                            fontSize="xs"
                                        >
                                            Favorite
                                        </Badge>
                                    )}
                                </HStack>

                                <Card.Title
                                    fontSize="md"
                                    fontWeight="bold"
                                    color="gray.900"
                                    lineClamp={1}
                                >
                                    {product.name}
                                </Card.Title>

                                <Card.Description
                                    fontSize="xs"
                                    color="gray.500"
                                    lineClamp={2}
                                    lineHeight="tall"
                                >
                                    {product.description}
                                </Card.Description>

                                <Box mt="auto" pt="1">
                                    <PriceComponent product={product} />
                                </Box>
                            </Card.Body>

                            <Card.Footer
                                px="4"
                                py="3"
                                bg={IsInFavoriteUser ? "pink.100/70" : "purple.50/40"}
                                borderTopWidth="1px"
                                borderColor={IsInFavoriteUser ? "pink.200" : "purple.100"}
                                justifyContent="space-between"
                                alignItems="center"
                                gap="2"
                            >
                                <ProductCardBTNS product={product} />
                            </Card.Footer>
                        </Card.Root>
                    )
                })}
            </SimpleGrid>
        </Box>
    )
}

export default ProductsGrid
