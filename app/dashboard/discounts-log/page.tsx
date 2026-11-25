'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import DiscountsLogTable from "./DiscountsLogTable"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { product } from "@prisma/client"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"
import { Box } from "@chakra-ui/react"
import DiscountsLogTableOnSmallDevices from "./DiscountsLogTableOnSmallDevices"

export interface Discount {
  id: number;
  discountType: string;
  discountPercentage: number | null;
  createdAt: Date;
  discountedProducts: product[]
  category: string | null
}
const DiscountsLogpage = () => {

  const { data: discounts, isLoading } = useQuery<Discount[]>({
    queryKey: ['discounts'],
    queryFn: async () => await axios.get('/api/discounts').then(res => res.data)
  })


  if (isLoading) return <TableSkeleton title="Discounts Log" />

  if (discounts!.length < 1) return <MainTitle title="no discounts process to show" />


  return (
    <>
      <MainTitle title="Discounts Log" />
      <Box display={{base:'none',md:'block'}}>
        <DiscountsLogTable discounts={discounts!} />
      </Box>

      <Box display={{base:'block',md:'none'}}>
        <DiscountsLogTableOnSmallDevices discounts={discounts!} />
      </Box>
    </>
  )
}

export default DiscountsLogpage
