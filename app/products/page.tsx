'use client'
import { $Enums, cart, favorite } from "@prisma/client"
import MainTitle from "../puplicComponents/MainTitle"
import ProductsGrid from "../puplicComponents/ProductsGrid"
import { OrderItemInterface } from "../myProfile/myOrders/page"
import PublicController from "../puplicComponents/PuplicController"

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
  favorites: favorite[],
  orderItems:OrderItemInterface[]
  carts:cart[]
  isDiscounted:boolean;
  oldPrice:number,
  priceAfterCoupon:number,
}


const PrdouctsPage = () => {

  return (
    <>
    <MainTitle title="products"/>
    <PublicController firstFilterationBy="category" secondFilterationBy="gender" />
    <ProductsGrid />
    </>
  )
}

export default PrdouctsPage

