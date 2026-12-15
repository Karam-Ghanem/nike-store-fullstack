import type { Metadata } from "next"
import FavoritePageComponent from "./FavoritePageComponent"
import { Product } from "../products/ProductsData"
import { getInitialFavoritedProduct } from "./HelperMethod/helperMethod"
import { getServerSession } from "next-auth"
import authOptions from "../auth/authOptions"
import MainTitle from "../puplicComponents/MainTitle"

export const metadata: Metadata = {
  title: "Favorites",
}

export interface Favorite {
  favoriteProduct: Product
  id: number
  productId: number
}

const FavoritePage = async () => {
  const session = await getServerSession(authOptions)
  if (!session)
    return <MainTitle title="Sign in required" />

  const favoritedProducts = await getInitialFavoritedProduct()

  if (!favoritedProducts || favoritedProducts && favoritedProducts.length < 1)
    return <MainTitle title="no favorite products to show" />

  return (
    <>
      {favoritedProducts && favoritedProducts.length > 1 && <MainTitle title="favorite" />}
      <FavoritePageComponent initialFavoritedProduct={favoritedProducts as Favorite[]} />
    </>
  )
}

export default FavoritePage