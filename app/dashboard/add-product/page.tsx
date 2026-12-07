import authOptions from "@/app/auth/authOptions"
import ProductForm from "@/app/products/ProductForm"
import MainTitle from "@/app/puplicComponents/MainTitle"
import { isAdmin } from "@/app/user/helperMethod"
import { Role } from "@prisma/client"
import { getServerSession } from "next-auth"

const AddProduct = async() => {
  const session  = await getServerSession(authOptions)

  if(!session)
    return <MainTitle title="Sign in required"/>

  if(!isAdmin(session.user.role as Role)) return <MainTitle title="Un Autorized"/>


  return (
    <>
    <MainTitle title="add product"/>
    <ProductForm/>
    </>
  )
}

export default AddProduct
