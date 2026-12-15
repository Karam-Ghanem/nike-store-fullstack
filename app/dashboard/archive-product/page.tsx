
import authOptions from "@/app/auth/authOptions"
import { getPageSize } from "@/app/helperMethod"
import MainTitle from "@/app/puplicComponents/MainTitle"
import ProductsGrid from "@/app/puplicComponents/ProductsGrid"
import { isAdmin } from "@/app/user/helperMethod"
import { Role } from "@prisma/client"
import { getServerSession } from "next-auth"

const ArchiveProductPage =async () => {


  const session = await getServerSession(authOptions)

  if(!session)
    return <MainTitle title="Sign in required"/>

  const pageSize = await getPageSize('Products')

  if(!isAdmin(session.user.role as Role)) 
    return <MainTitle title="Un Authorized"/>
  
  return (
    <>
    <MainTitle title="archive product"/>
      <ProductsGrid pageSize={pageSize}/>
    </>
  )
}

export default ArchiveProductPage
