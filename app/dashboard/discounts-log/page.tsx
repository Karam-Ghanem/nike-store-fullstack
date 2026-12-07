import { getServerSession } from "next-auth"
import DiscountsLogPageComponent, { Discount } from "./DiscountsLogPageComponent"
import { getInitialDiscounts } from "./HelperMethod/helperMethod"
import authOptions from "@/app/auth/authOptions"
import { isAdmin } from "@/app/user/helperMethod"
import { Role } from "@prisma/client"
import MainTitle from "@/app/puplicComponents/MainTitle"
import { getPageSize } from "@/app/helperMethod"



const DiscountsLogpage = async() => {

  const session = await getServerSession(authOptions)

  if(!session)
    return <MainTitle title="Sign in required"/>


  if(!isAdmin(session.user.role as Role))
    return <MainTitle title="un authorized"/>


  const discounts = await getInitialDiscounts()
  const pageSize = await getPageSize('Return Requests')


  if(!discounts|| (discounts&&discounts.length<1)) 
    return <MainTitle title="no discounts to show"/>


  return (
    <>
      <DiscountsLogPageComponent pageSize={pageSize} initialDiscounts={discounts as Discount[]}/>
    </>
  )
}

export default DiscountsLogpage
