'use client'

import MainTitle from "@/app/puplicComponents/MainTitle"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { RequestStatus, User } from "@prisma/client"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"
import ReturnRequestTableOnLargeDevices from "./ReturnRequestTableOnLargeDevices"
import { Box, Center, Flex } from "@chakra-ui/react"
import ReturnRequestTableOnSmallDevices from "./ReturnRequestTableOnSmallDevices"
import EditReturnDeadLineDialog from "@/app/myProfile/myOrders/EditReturnDeadLineDialog"


export interface ReturnRequest {
    id: number;
    orderId: number;
    userId: string;
    requestStatus: RequestStatus;
    returnReason: string;
    createdAt: Date;
    updatedAt: Date;
    user: User
}
const ReturnRequestsPage = () => {
    const { data: returnRequests, isLoading } = useQuery<ReturnRequest[]>({
        queryKey: ['return-request'],
        queryFn: async () => await axios.get('/api/returnRequest/').then(res => res.data)
    })

    if (isLoading) return <TableSkeleton title="eturn Request" />


    return (
        <>
            <MainTitle title="Return Request" />
            <Box display={{ base: 'none', md: 'block' }}>
                <ReturnRequestTableOnLargeDevices returnRequests={returnRequests!} />
            </Box>
            <Box display={{ base: 'block', md: 'none' }}>
                <ReturnRequestTableOnSmallDevices returnRequests={returnRequests!} />
            </Box>
        </>
    )
}

export default ReturnRequestsPage

