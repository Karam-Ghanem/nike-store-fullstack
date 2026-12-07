'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import ReturnRequestTableOnLargeDevices from "./ReturnRequestTableOnLargeDevices"
import { Box } from "@chakra-ui/react"
import ReturnRequestTableOnSmallDevices from "./ReturnRequestTableOnSmallDevices"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"
import { useQuery } from "@tanstack/react-query"
import { ReturnRequest } from "./page"
import axios from "axios"
import Pagenation from "@/app/puplicComponents/Pagination"
import { useSearchParams } from "next/navigation"


const ReturnRequestsPageComponent = ({ initialReturnRequest, pageSize }: { initialReturnRequest: ReturnRequest[], pageSize :number}) => {

  const searchParams = useSearchParams()
  const page = searchParams.get('page')||'1'


    const { data: returnRequests, isLoading } = useQuery<ReturnRequest[]>({
      queryKey: ['return-request', initialReturnRequest, page],
      queryFn: async () => await axios.get(`/api/returnRequest/?page=${page}`).then(res => res.data),
        initialData: initialReturnRequest
    })

  const { data: returnRequestCount, isLoading: returnRequestCountIsLoading } = useQuery<number>({
    queryKey: ['return-request-count'],
    queryFn: async () => await axios.get(`/api/returnRequest/returnRequestCount`).then(res => res.data.returnRequestCount),
    initialData: 0
  })

  if (isLoading || returnRequestCountIsLoading) return <TableSkeleton title="eturn Request" />
  return (
    <>
          <MainTitle title="Return Request" />
      <Pagenation itemCount={returnRequestCount} pageSize={pageSize}/>
          <Box display={{ base: 'none', md: 'block' }}>
              <ReturnRequestTableOnLargeDevices returnRequests={returnRequests!} />
          </Box>
          <Box display={{ base: 'block', md: 'none' }}>
              <ReturnRequestTableOnSmallDevices returnRequests={returnRequests!} />
          </Box>
    </>
  )
}

export default ReturnRequestsPageComponent
