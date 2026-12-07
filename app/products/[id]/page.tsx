
import prisma from "@/prisma/client";
import ProductDetailsPageComponent from "./ProductDetailsPageComponent";
import { Product } from "../ProductsData";
import MainTitle from "@/app/puplicComponents/MainTitle";
import { getInitialProductsCart } from "@/app/cart/HelperMethod/helperMethod";
import { Cart } from "@/app/cart/page";

const ProductDetailsPage = async ({ params }: { params: Promise<{ id: string }> }) => {

    const { id } = await params
    const cuurentProductId = Number(id)

    const currentProduct = await prisma.product.findUnique({
        where: {
            id: cuurentProductId
        },
        include:{
            stocks:{
                include:{
                    size:true
                }
            }
        }
    })

    const productsCart = await getInitialProductsCart()
    
    if (!currentProduct || !productsCart)
        return <MainTitle title="Not Found" />

    return (
        <>
            <ProductDetailsPageComponent initialProductsCart={productsCart as Cart[]} initialCurrentProductDetails={currentProduct as Product} />
        </>
    )
}

export default ProductDetailsPage
