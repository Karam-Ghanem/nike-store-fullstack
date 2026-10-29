'use client'
import { $Enums } from "@prisma/client"
import MainTitle from "../puplicComponents/MainTitle"
import FavoriteTable from "./FavoriteTable"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import TableSkeleton from "../puplicComponents/TableSkeleton"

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

const FavoritePage = () => {

  const { data: favoriteProducts = [], isLoading } = useQuery<Favorite[]>({
    queryKey: ['favorite'],
    queryFn: () => axios.get('/api/favorite').then(res => res.data),
    staleTime: 1000 * 60,
    retry: 3,
  })


  if (isLoading) return <TableSkeleton title="favorite" />
  if (favoriteProducts!.length < 1) return <MainTitle title="no favorite to show" />
  return (
    <>
      <MainTitle title="favorite" />
      <FavoriteTable favoriteProducts={favoriteProducts!} />
    </>
  )
}

export default FavoritePage


