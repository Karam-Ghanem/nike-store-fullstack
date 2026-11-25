'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import OrderItemsTable from "./OrderItemsTable"
import { Box, Text } from "@chakra-ui/react"
import OrderItemsTableOnSmallDevices from "./OrderItemsTableOnSmallDevices"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { OrderItemInterface } from "../page"
import { useParams } from "next/navigation"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"


const OrderDetails =  () => {

    const params = useParams<{ id: string }>()
    const orderId = parseInt(params?.id)

    const { data: orderItems,isLoading,error } = useQuery<OrderItemInterface[]>({
        queryKey:[orderId],
        queryFn:async()=>await axios.get(`/api/order/${orderId}`).then(res=>res.data),
    })

    if (isLoading) return <TableSkeleton title="order items"/>
    if(!orderItems)
    if(error) return <Text>error</Text>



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
