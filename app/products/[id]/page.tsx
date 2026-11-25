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

export interface ProductWithStocks {
    name: string;
    id: number;
    description: string | null;
    price: number;
    createdAt: Date;
    updatedAt: Date;
    category: $Enums.Category;
    gender: $Enums.Gender;
    image: string;
    isArchived: boolean | null;
    archivedAt: Date | null;
    priceAfterCoupon: number | null,
    stocks: {
        id: number;
        quantity:number;
        size: {
            value: string;
            id: number
        }
    }[]
    carts:{
        productStock:{
            id:number;
            quantity:number
        }
    }[]
}

const ProductDetailsPage =  () => {
    const params = useParams<{ id: string }>()
    const productId = parseInt(params?.id)

    const { data: currentProduct, isLoading:currentProductIsLoading, error:errorInLoadingCurrentProduct } = useQuery<ProductWithStocks>({
        queryKey: [productId],
        queryFn: async () => await axios.get(`/api/products/${productId}`).then(res => res.data),
    })

    const { data: productsCart, isLoading:productsCartIsLoading,error:errorInLoadingProductsCart } = useQuery<cart[]>({
        queryKey: ['cart'],
        queryFn: () => axios.get('/api/cart').then(res => res.data),
        staleTime: 0
    })


    if(currentProductIsLoading || productsCartIsLoading) return <Box>
        <FullInformationProductSkeleton/>
        <MainTitle title="related products"/>
        <ProductGridSkeleton skeletonCount={10}/>
    </Box>

    return (
        <>
            <FullInformationProduct productsCart={productsCart!} currentProduct={currentProduct!} />
            <RelatedProducts currentProduct={currentProduct!} />
        </>
    )
}

export default ProductDetailsPage
