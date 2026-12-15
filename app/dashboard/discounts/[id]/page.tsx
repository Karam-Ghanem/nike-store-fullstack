import type { Metadata } from "next";
import MainTitle from "@/app/puplicComponents/MainTitle";
import prisma from "@/prisma/client";
import DiscountForm from "../DiscountForm";
import { DiscountType } from "../DiscountForm";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const currentId = parseInt(id);

    const currentProduct = await prisma.product.findUnique({
        where: {
            id: currentId,
        },
        select: {
            name: true,
        },
    });

    return {
        title: currentProduct?.name
            ? `Discount ${currentProduct.name}`
            : "Product Discount",
    };
}

const DiscountProductPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params

    const currentId = parseInt(id)

    const currentProduct = await prisma.product.findUnique({
        where: {
            id: currentId
        }
    })

    return (
        <>
            <MainTitle title={`discount ${currentProduct?.name}`} />
            <DiscountForm DiscountT={DiscountType.singleDiscount} />
        </>
    )
}

export default DiscountProductPage