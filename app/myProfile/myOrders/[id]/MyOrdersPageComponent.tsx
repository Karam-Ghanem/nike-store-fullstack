'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import OrderTable from "../OrderTable"
import { Box } from "@chakra-ui/react";
import TableSkeleton from "@/app/puplicComponents/TableSkeleton";
import OrderTableOnSmallDevices from "../OrderTableOnSmallDevices"
import PublicController from "@/app/puplicComponents/PuplicController";
import { useSearchParams } from "next/navigation";
import { OrderInterface } from "../page"
import Pagenation from "@/app/puplicComponents/Pagination"
const MyOrdersPageComponent = ({ initialMyOrders, pageSize }: { initialMyOrders: OrderInterface[], pageSize :number}) => {
    const searchparams = useSearchParams()

    const statusFilter = searchparams.get('status')
    const orderBy = searchparams.get('orderBy')
    const page = searchparams.get('page')||'1'
    const { data: orders, isLoading } = useQuery<OrderInterface[]>({
        queryKey: ['order', statusFilter, orderBy, initialMyOrders, page],
        queryFn: async () => {

            const params = new URLSearchParams(searchparams)

            if (statusFilter) params.append('status', statusFilter)
            if (orderBy) params.append('orderBy', orderBy)
            if(page) params.append('page',page)


            const url = params.toString() ? `/api/order/?myOrders=true/${params.toString()}` : `/api/order/?myOrders=true&page=${page}`

            const res = await axios.get(url)
            return res.data
        },
        initialData: initialMyOrders
    })

    const { data: orderCount,isLoading:orderCountIsLoading } = useQuery<number>({
        queryKey: ['order-count'],
        queryFn: async () => await axios.get(`/api/order/orderCount?myOrders=true`).then(res=>res.data.orderCount),
        initialData:0
    })

    console.log(orderCount)
    if (isLoading || orderCountIsLoading) return <TableSkeleton title="my orders" />
    if (!orders || orders!.length < 1) return <MainTitle title="no orders to show" />
  return (
    <>
          
          <PublicController firstFilterationBy="status" />

          <Pagenation itemCount={orderCount} pageSize={pageSize} />

          <Box display={{ base: 'none', md: 'block' }}>
              <OrderTable orders={orders!} />
          </Box>
          <Box display={{ md: 'none' }}>
              <OrderTableOnSmallDevices orders={orders!} />
          </Box>
    </>
  )
}

export default MyOrdersPageComponent
