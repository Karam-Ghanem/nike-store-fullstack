'use client'
import OrderTable from "@/app/myProfile/myOrders/OrderTable"
import { OrderInterface } from "@/app/myProfile/myOrders/page"
import MainTitle from "@/app/puplicComponents/MainTitle"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useSearchParams } from "next/navigation"
import PublicController from "@/app/puplicComponents/PuplicController"
import OrderTableOnSmallDevices from "@/app/myProfile/myOrders/OrderTableOnSmallDevices"
import { Box } from "@chakra-ui/react"
import Pagenation from "@/app/puplicComponents/Pagination"

const DashboardOrdersPageComponent = ({ initialDasboardOrders, pageSize }: { initialDasboardOrders: OrderInterface[], pageSize :number}) => {
    const searchparams = useSearchParams()
    const statusFilter = searchparams.get('status')
    const userFilter = searchparams.get('user')
    const orderBy = searchparams.get('orderBy')
    const page = searchparams.get('page') || '1'

    const { data: orders, isLoading } = useQuery<OrderInterface[]>({

        queryKey: ['order', statusFilter, userFilter, orderBy, initialDasboardOrders, page],
        queryFn: async () => {
            const params = new URLSearchParams()
            if (statusFilter) params.append("status", statusFilter)
            if (userFilter) params.append('user', userFilter)
            if (orderBy) params.append('orderBy', orderBy)
            if (page) params.append('page', page)
            const url = params.toString() ? `/api/order/?${params?.toString()}` : '/api/order'
            const res = await axios.get(url)
            return res.data
        },
        initialData: initialDasboardOrders
    })

    const {data:orderCount,isLoading:OrderCountIsLoading} = useQuery<number>({
        queryKey:['order'],
        queryFn: async () => await axios.get(`/api/order/orderCount`).then(res => res.data.orderCount),
        initialData:0
    })




    if (isLoading || OrderCountIsLoading ) return <TableSkeleton title="Users's Orders" />

    if (orders!.length < 1) return <MainTitle title="no orders to show" />
    
  return (
    <>
          <MainTitle title="Users's Orders" />
          <PublicController firstFilterationBy="status" secondFilterationBy="user" />
          <Pagenation itemCount={orderCount} pageSize={pageSize} />
          <Box display={{ base: 'none', md: 'block' }}>
              <OrderTable orders={orders!} isDashboard={true} />
          </Box>
          <Box display={{ base: 'block', md: 'none' }}>
              <OrderTableOnSmallDevices orders={orders!} />
          </Box>
    </>
  )
}

export default DashboardOrdersPageComponent
