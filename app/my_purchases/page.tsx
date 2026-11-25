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


const MyPurchasesPage = () => {
    const searchParams = useSearchParams()

    const returnRequestStatus = searchParams.get('return-status')
    const [returnStatus,setReturnStatus]=useState<RequestStatus>()

    const { data: myPurchases, isLoading } = useQuery<OrderInterface[]>({
        queryKey: ['my-purchases', returnRequestStatus, returnStatus],
        queryFn: async () =>{

            const url = returnRequestStatus ? `/api/order/?status=PAID&myPurchases=true&return-status=${returnRequestStatus}` : `/api/order/?status=PAID&myPurchases=true`

            const res = await axios.get(url)
            
            return res.data
        } 
    })
    if(isLoading) return <TableSkeleton title="my purchases"/>
    if (myPurchases!.length < 1) return (
        <Box>
            <MainTitle title="no orders to show" />
            <PublicController firstFilterationBy="return-status" />
        </Box>
    )


    return (
        <>
        <MainTitle title="my purchases"/>
        <PublicController firstFilterationBy="return-status"/>
        <MyPurchasesOrderTable myPurchases={myPurchases!} setReturnStatus={(returnStatus) => setReturnStatus(returnStatus)}/>
        </>
    )
}

export default MyPurchasesPage



