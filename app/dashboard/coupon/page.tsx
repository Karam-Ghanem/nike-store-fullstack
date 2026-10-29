'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import CouponTable from "./CouponTable"
import CouponForm from "./CouponForm"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import SmallTableSkeleton from "@/app/puplicComponents/SmallTableSkeleton"
import { coupon } from "@prisma/client"

const CouponsPage = () => {
  const { data: coupons = [], isLoading } = useQuery<coupon[]>({
    queryKey: ['cart'],
    queryFn: () => axios.get('/api/coupon').then(res => res.data),
    staleTime: 60 * 100 * 1000
  })

  if (isLoading) return <SmallTableSkeleton title="coupons"/>
  return (
    <>
    {coupons.length > 1 && <MainTitle title="coupons" />}
    <CouponTable coupons={coupons}/>
    <CouponForm/>
    </>
  )
}

export default CouponsPage
