'use client'
import { $Enums, cart } from "@prisma/client"
import FullInformationProduct from "./FullInformationProduct"
import RelatedProducts from "./RelatedProducts"
import { useParams } from "next/navigation";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { Box } from "@chakra-ui/react";
import ProductGridSkeleton from "../ProductGridSkeleton";
import MainTitle from "@/app/puplicComponents/MainTitle";
import FullInformationProductSkeleton from "./FullInformationProductSkeleton";
import { Product } from "../ProductsData";
import { Cart } from "@/app/cart/page";

const ProductDetailsPageComponent = ({ initialCurrentProductDetails, initialProductsCart }: { initialCurrentProductDetails: Product, initialProductsCart:Cart[] }) => {
    const params = useParams<{ id: string }>()
    const productId = parseInt(params?.id)

    const { data: currentProduct, isLoading: currentProductIsLoading } = useQuery<Product>({
        queryKey: [productId, initialCurrentProductDetails],
        queryFn: async () => await axios.get(`/api/products/${productId}`).then(res => res.data),
        initialData: initialCurrentProductDetails
    })

    const { data: productsCart, isLoading: productsCartIsLoading } = useQuery<Cart[]>({
        queryKey: ['cart', initialProductsCart],
        queryFn: async() => await axios.get('/api/cart').then(res => res.data),
        staleTime: 0,
        initialData: initialProductsCart
    })


    if (currentProductIsLoading || productsCartIsLoading) return
    <Box>
        <FullInformationProductSkeleton />
        <MainTitle title="related products" />
        <ProductGridSkeleton skeletonCount={10} />
    </Box>

    return (
        <>
            <FullInformationProduct productsCart={productsCart!} currentProduct={currentProduct!} />
            <RelatedProducts currentProduct={currentProduct!} />
        </>
    )
}

export default ProductDetailsPageComponent
