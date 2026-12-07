import Coupon_Size_Form from "@/app/puplicComponents/Coupon_Size_Form"
import SizespageComponent from "./SizespageComponent"
import { getInitialSizes } from "./HelperMethod"
import { Role, size } from "@prisma/client"
import { getServerSession } from "next-auth"
import authOptions from "@/app/auth/authOptions"
import { isAdmin } from "@/app/user/helperMethod"
import MainTitle from "@/app/puplicComponents/MainTitle"


const SizesPage = async () => {

  const session = await getServerSession(authOptions)
  if(!session)
    return <MainTitle title="Sign in required"/>

  if(session&&!isAdmin(session.user.role as Role))
    return <MainTitle title="Un Authorized"/>

  const sizes = await getInitialSizes()


  if (!sizes || sizes.length<1)
     return <MainTitle title="no sizes to show"/>

  return (
    <>
      <SizespageComponent initialSizes={sizes as size[]} />
      <Coupon_Size_Form type="size" />
    </>
  )
}
export default SizesPage
