import MainTitle from "@/app/puplicComponents/MainTitle"
import prisma from "@/prisma/client";
import { product } from "@prisma/client";
import DiscountForm from "../DiscountForm";
import { DiscountType } from "../DiscountForm";

const DiscountProductPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params

    const currentId = parseInt(id)

    const currentProduct: product | null = await prisma.product.findUnique({
        where: {
            id: currentId
        }
    })

    return (
        <>
            <MainTitle title={`discount ${currentProduct?.name}`} />
            <DiscountForm DiscountT={DiscountType.singleDiscount}/>
        </>
    )
}

export default DiscountProductPage
