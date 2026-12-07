'use client'
import Coupon_Size_Table from "@/app/puplicComponents/Coupon_Size_Table"
import MainTitle from "@/app/puplicComponents/MainTitle"
import { useQuery } from "@tanstack/react-query"
import { coupon } from "@prisma/client"
import axios from "axios"
import SmallTableSkeleton from "@/app/puplicComponents/SmallTableSkeleton"

const CouponsPageComponent = ({ initialCoupons }: { initialCoupons: coupon[] }) => {
  const { data: coupons, isLoading } = useQuery<coupon[]>({
    queryKey: ['coupons', initialCoupons],
    queryFn: async () => await axios.get('/api/coupon').then(res => res.data),
    staleTime: 0,
    initialData: initialCoupons
  })

  if (isLoading) return <SmallTableSkeleton title="coupons" />
  if (coupons && coupons.length < 1) return <MainTitle title="np coupons to show" />
  return (
    <>
      <MainTitle title="coupons" />
      <Coupon_Size_Table type="coupon" items={coupons} />
    </>
  )
}

export default CouponsPageComponent
