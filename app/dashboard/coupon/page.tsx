import MainTitle from "@/app/puplicComponents/MainTitle"
import CouponTable from "./CouponTable"
import CouponForm from "./CouponForm"
import prisma from "@/prisma/client"

const page = async() => {
  const coupons = await prisma.coupon.findMany()
  return (
    <>
    <MainTitle title="coupons"/>
    <CouponTable coupons={coupons}/>
    <CouponForm/>
    </>
  )
}

export default page
