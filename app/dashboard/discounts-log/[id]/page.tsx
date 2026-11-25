import MainTitle from "@/app/puplicComponents/MainTitle"
import prisma from "@/prisma/client"
import { product } from "@prisma/client"
import DiscountedProductsTable from "./DiscountedProductsTable"
import { Box } from "@chakra-ui/react"
import DiscountedProductsTableOnSmallDevices from "./DiscountedProductsTableOnSmallDevices"

const DiscountedProductPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params
    const currentId = parseInt(id)
    const discountedProducts: product[] | null = await prisma.product.findMany({
        where: {
            discountProcessId: currentId
        }
    })
    return (
        <>
            <MainTitle title={`Discount Process ${currentId}`} />
            <Box display={{base:'none',md:'block'}}>
                <DiscountedProductsTable discountedProducts={discountedProducts!} />
            </Box>
            <Box display={{base:'block',md:'none'}}>
                <DiscountedProductsTableOnSmallDevices discountedProducts={discountedProducts!} />
            </Box>
        </>
    )
}

export default DiscountedProductPage
