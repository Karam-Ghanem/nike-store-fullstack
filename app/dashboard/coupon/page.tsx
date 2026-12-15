import type { Metadata } from "next"
import Coupon_Size_Form from "@/app/puplicComponents/Coupon_Size_Form"
import CouponsPageComponent from "./CouponsPageComponent"
import { getServerSession } from "next-auth"
import authOptions from "@/app/auth/authOptions"
import { coupon, Role } from "@prisma/client"
import { isAdmin } from "@/app/user/helperMethod"
import MainTitle from "@/app/puplicComponents/MainTitle"
import { getInitialCoupon } from "./HelperMethod/helperMethod"

export const metadata: Metadata = {
  title: "Coupons",
}

const CouponsPage = async () => {

  const session = await getServerSession(authOptions)
  if (!session)
    return <MainTitle title="Sign in required" />

  if (session && !isAdmin(session.user.role as Role))
    return <MainTitle title="Un Authorized" />

  const coupons = await getInitialCoupon()


  if (!coupons || coupons.length < 1) return <MainTitle title="no coupons to show" />

  return (
    <>
      <CouponsPageComponent initialCoupons={coupons as coupon[]} />
      <Coupon_Size_Form type="coupon" />
    </>
  )
}

export default CouponsPage