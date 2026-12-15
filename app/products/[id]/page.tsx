import type { Metadata } from "next";
import prisma from "@/prisma/client";
import ProductDetailsPageComponent from "./ProductDetailsPageComponent";
import { Product } from "../ProductsData";
import MainTitle from "@/app/puplicComponents/MainTitle";
import { getInitialProductsCart } from "@/app/cart/HelperMethod/helperMethod";
import { Cart } from "@/app/cart/page";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const currentProductId = Number(id);

    const product = await prisma.product.findUnique({
        where: {
            id: currentProductId,
        },
        select: {
            name: true,
            description: true,
        },
    });

    if (!product) {
        return {
            title: "Product Not Found",
        };
    }

    return {
        title: product.name,
        description:
            product.description ||
            `Shop ${product.name} at Nike Store — view availability, sizes, and product details.`,
    };
}

const ProductDetailsPage = async ({ params }: { params: Promise<{ id: string }> }) => {

    const { id } = await params
    const cuurentProductId = Number(id)

    const currentProduct = await prisma.product.findUnique({
        where: {
            id: cuurentProductId
        },
        include: {
            stocks: {
                include: {
                    size: true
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