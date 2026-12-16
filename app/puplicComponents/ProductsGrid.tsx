'use client'
import { Box, Button, Card, Flex, HStack, SimpleGrid, Text } from "@chakra-ui/react"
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


interface Props{
    ActualProducts?: Product[]
    isRelatedProducts?: boolean
    productCategory?: Category,
    isInLandingPage?: boolean,
    pageSize?: number
}

const ProductsGrid = ({ ActualProducts, isRelatedProducts, productCategory, isInLandingPage, pageSize }: Props) => {

    const { data: session } = useSession()

    const searchParams = useSearchParams();
    const categoryFilter = searchParams.get("category");
    const genderFilter = searchParams.get("gender");
    const page = searchParams.get('page')


    const isDefaultFirstPage = !categoryFilter && !genderFilter && !page;



    const { data: responseData, isLoading } = useQuery<{ products: Product[]; itemCount: number }>({
        initialData: isDefaultFirstPage ? { products: ActualProducts || [], itemCount: ActualProducts?.length || 0 } : undefined,
        queryKey: ['products', categoryFilter, genderFilter, page],
        queryFn: async () => {
            const params = new URLSearchParams();
            if (categoryFilter) params.append("category", categoryFilter);
            if (genderFilter) params.append("gender", genderFilter);
            if (page) params.append('page', page.toString())
            const url = params.toString() ? `/api/products?${params.toString()}` : '/api/products';
            const res = await axios.get(url);
            return res.data;
        },
        staleTime: 0,
        retry: 3,
    });

    const itemCount = responseData?.itemCount



    const products = responseData?.products || [];

    const relatedProducts = products?.filter(relproduct => relproduct.category == productCategory)
    const showedProducts = isRelatedProducts ? relatedProducts : products

    if (isLoading) return <ProductGridSkeleton skeletonCount={10} />

    if (showedProducts.length < 1) return <MainTitle title="No matching products found" />

    return (
        <>
            <Box>
                <Link href={'/products'}>
                    <Button bg={'#6c14d0'} size={{ base: 'xs', sm: 'xl', md: 'lg' }} marginBottom={{ base: 20, sm: 12 }}>Show All Products </Button>
                </Link>
                {!isInLandingPage&&
                    <Pagination
                        itemCount={itemCount!}
                        pageSize={pageSize!}
                    />}

                <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }} gap={{ sm: 2, md: 10 }} >
                    {showedProducts?.map((product, index) => {
                        if (isInLandingPage && index >= 3) return; // to show just 3 products
                        const IsInFavoriteUser = session?.user.id && product.favorites?.some((favorite) => favorite.productId === product.id)
                        return (
                            (
                                <Card.Root scale={{ base: '0.8', sm: '1' }} marginTop={{ base: '-80px', sm: '0' }} key={product.id} maxW="sm" overflow="hidden" bg={IsInFavoriteUser ? "#FECDD3" : "#f6f6f6"} className="shadow-2xl cursor-pointer" _hover={{ transition: '0.5s', transform: "translate(-5px,-5px)" }}>
                                    <Link href={`/products/${product.id}`}>
                                        <Image
                                            src={product.image || '/LandingPage/landingPagShoese.png'}
                                            alt="Green double couch with wooden legs"
                                            width={250}
                                            height={200}
                                            style={{ width: "100%", height: "auto" }}
                                        /></Link>
                                    <Card.Body gap="2">
                                        <Card.Title>{product.name}</Card.Title>
                                        <Card.Description>
                                            {product.description}
                                        </Card.Description>
                                        {/* ************************************************************************************** */}
                                        <Card.Description>
                                            {product.category}
                                        </Card.Description>
                                        <Card.Description>
                                            {product.gender}
                                        </Card.Description>
                                        {/* ********************************************************************************************** */}
                                        <PriceComponent product={product} />
                                    </Card.Body>
                                    <Card.Footer gap="20">
                                        <ProductCardBTNS product={product} />

                                    </Card.Footer>
                                </Card.Root>
                            ))
                    }
                    )
                    }

                </SimpleGrid>
            </Box>
           
        </>
    )
}

export default ProductsGrid