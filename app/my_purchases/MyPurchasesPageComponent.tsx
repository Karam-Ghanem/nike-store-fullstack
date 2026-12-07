'use client'
import MainTitle from "../puplicComponents/MainTitle"
import MyPurchasesOrderTable from "./MyPurchasesOrderTable"
import { OrderInterface } from "../myProfile/myOrders/page"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import TableSkeleton from "../puplicComponents/TableSkeleton"
import PublicController from "../puplicComponents/PuplicController"
import { useSearchParams } from "next/navigation"
import { Box } from "@chakra-ui/react"
import { useState } from "react"
import { RequestStatus } from "@prisma/client"
import Pagenation from "../puplicComponents/Pagination"

const MyPurchasesPageComponent = ({ initialPurchases, pageSize }: { initialPurchases: OrderInterface[], pageSize :number}) => {
    const searchParams = useSearchParams()

    const returnRequestStatus = searchParams.get('return-status')
    const page = searchParams.get('page')||'1'
    const [returnStatus, setReturnStatus] = useState<RequestStatus>()

    const { data: myPurchases, isLoading } = useQuery<OrderInterface[]>({
        queryKey: ['my-purchases', returnRequestStatus, returnStatus, initialPurchases, page],
        queryFn: async () => {

            const url = returnRequestStatus ? `/api/order/?status=PAID&myPurchases=true&return-status=${returnRequestStatus}&page=${page}` : `/api/order/?status=PAID&myPurchases=true&page=${page}`

            const res = await axios.get(url)

            return res.data
        },
        initialData: initialPurchases
    })


    const { data: myPurcahsesCount, isLoading: myPurcahsesCountIsLoading } = useQuery<number>({
        queryKey: ['my-purchases'],
        queryFn: async () => await axios.get(`/api/order/orderCount/?myPurchases=true`).then(res => res.data.orderCount),
        initialData: 0
    })


    if (isLoading || myPurcahsesCountIsLoading) return <TableSkeleton title="my purchases" />
    console.log(myPurcahsesCount)

    if (myPurchases!.length < 1) return (
        <Box>
            <MainTitle title="no purcahses to show" />
            <PublicController firstFilterationBy="return-status" />
        </Box>
    )

  return (
    <>
          <PublicController firstFilterationBy="return-status" />
          <Pagenation itemCount={myPurcahsesCount} pageSize={pageSize}/>
          <MyPurchasesOrderTable myPurchases={myPurchases!} setReturnStatus={(returnStatus) => setReturnStatus(returnStatus)} />
    </>
  )
}

export default MyPurchasesPageComponent
