'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import SmallTableSkeleton from "@/app/puplicComponents/SmallTableSkeleton"
import { coupon } from "@prisma/client"
import Coupon_Size_Table from "@/app/puplicComponents/Coupon_Size_Table"
import Coupon_Size_Form from "@/app/puplicComponents/Coupon_Size_Form"

const CouponsPage = () => {
  const { data: coupons = [], isLoading } = useQuery<coupon[]>({
    queryKey: ['coupons'],
    queryFn: () => axios.get('/api/coupon').then(res => res.data),
    staleTime: 60 * 100 * 1000
  })

  if (isLoading) return <SmallTableSkeleton title="coupons"/>
  return (
    <>
    {coupons.length > 1 && <MainTitle title="coupons" />}
    <Coupon_Size_Table type="coupon" items={coupons}/>
    <Coupon_Size_Form type="coupon"/>
    </>
  )
}

export default CouponsPage
