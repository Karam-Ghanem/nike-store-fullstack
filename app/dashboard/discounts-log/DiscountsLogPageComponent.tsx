'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import DiscountsLogTable from "./DiscountsLogTable"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { product } from "@prisma/client"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"
import { Box } from "@chakra-ui/react"
import DiscountsLogTableOnSmallDevices from "./DiscountsLogTableOnSmallDevices"
import Pagenation from "@/app/puplicComponents/Pagination"
import { useSearchParams } from "next/navigation"

export interface Discount {
    id: number;
    discountType: string;
    discountPercentage: number | null;
    createdAt: Date;
    discountedProducts: product[]
    category: string | null
}


const DiscountsLogPageComponent = ({ initialDiscounts }: { initialDiscounts: Discount[]}) => {

    const searchParams = useSearchParams()
    const page = searchParams.get('page')||'1'
    const { data: discounts, isLoading } = useQuery<Discount[]>({
        queryKey: ['discounts', initialDiscounts, page],
        queryFn: async () => await axios.get(`/api/discounts/?page=${page}`).then(res => res.data),
        initialData: initialDiscounts
    })




    if (isLoading) return <TableSkeleton title="Discounts Log" />

    if ( !discounts||(discounts&& discounts.length < 1)) return <MainTitle title="no discounts process to show" />

  return (
    <>
          <Box display={{ base: 'none', md: 'block' }}>
              <DiscountsLogTable discounts={discounts} />
          </Box>
          <Box display={{ base: 'block', md: 'none' }}>
              <DiscountsLogTableOnSmallDevices discounts={discounts} />
          </Box>
    </>
  )
}
export default DiscountsLogPageComponent
