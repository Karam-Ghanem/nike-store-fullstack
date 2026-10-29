'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import SizeForm from "./SizeForm"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import SmallTableSkeleton from "@/app/puplicComponents/SmallTableSkeleton"
import Coupon_Size_Table from "@/app/puplicComponents/Coupon_Size_Table"
import Coupon_Size_Form from "@/app/puplicComponents/Coupon_Size_Form"

const SizesPage =  () => {
  const { data: sizes = [], isLoading } = useQuery({
    queryKey: ['cart'],
    queryFn: () => axios.get('/api/sizes').then(res => res.data),
    staleTime: 60 * 100 * 1000
  })
  if (isLoading) return <SmallTableSkeleton title="sizes"/>
  return (
    <>
      {sizes.length > 1 && <MainTitle title="Sizes" />}
      <Coupon_Size_Table type="size" items={sizes} />
      {/* <SizeForm /> */}
      <Coupon_Size_Form type="size"/>
    </>
  )
}
export default SizesPage
