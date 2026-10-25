import { $Enums } from "@prisma/client"
import MainTitle from "../puplicComponents/MainTitle"
import FavoriteTable from "./FavoriteTable"
import prisma from "@/prisma/client"
export interface Favorite {
  favoriteProduct: {
    id: number
    name: string
    image: string
    description: string | null
    price: number
    createdAt: Date
    updatedAt: Date
    category: $Enums.Category
    gender: $Enums.Gender
    isArchived: boolean | null
    archivedAt: Date | null
  }
  id: number
  productId: number
}

const FavoritePage = async() => {
  const favoriteProducts = await prisma.favorite.findMany({
    include: {
      favoriteProduct: true
    }
  })

  if (favoriteProducts.length < 1) return <MainTitle title="no favorites to show" />
  return (
    <>
      <MainTitle title="favorite" />
      <FavoriteTable favoriteProducts={favoriteProducts} />
    </>
  )
}

export default FavoritePage


