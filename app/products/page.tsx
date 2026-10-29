import { $Enums, favorite } from "@prisma/client"
import MainTitle from "../puplicComponents/MainTitle"
import ProductsGrid from "../puplicComponents/ProductsGrid"
export interface ProductWithFav {
  name: string
  id: number
  description: string | null
  price: number
  createdAt: Date
  updatedAt: Date
  category: $Enums.Category
  gender: $Enums.Gender
  image: string
  isArchived: boolean | null
  archivedAt: Date | null
  favorites: favorite[]
}


const page =() => {


  return (
    <>
    <MainTitle title="products"/>
    <ProductsGrid/>
    </>
  )
}

export default page

