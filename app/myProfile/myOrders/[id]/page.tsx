import MainTitle from "@/app/puplicComponents/MainTitle"
import OrderItemsTable from "./OrderItemsTable"
import prisma from "@/prisma/client"
import { Box } from "@chakra-ui/react"
import OrderItemsTableOnSmallDevices from "./OrderItemsTableOnSmallDevices"


const OrderDetails = async ({ params }: { params: Promise<{ id: string }> }) => {

    const { id } = await params
    const orderId = parseInt(id)

    const orderItems = await prisma.orderItem.findMany({
        where: {
            orderId: orderId
        },
        include: {
            product: true,
            productStock: {
                include: {
                    size: true
                }
            }
        }
    })


    return (
        <>
            <MainTitle title="order items" />
            <Box display={{base:'none',md:'block'}}>
                <OrderItemsTable orderItems={orderItems!} />
            </Box>
            <Box display={{md:'none'}}>
                <OrderItemsTableOnSmallDevices orderItems={orderItems!}/>
            </Box>



        </>
    )
}

export default OrderDetails
