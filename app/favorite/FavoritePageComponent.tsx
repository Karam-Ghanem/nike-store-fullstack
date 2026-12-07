'use client'
import MainTitle from "../puplicComponents/MainTitle"
import FavoriteTable from "./FavoriteTable"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import TableSkeleton from "../puplicComponents/TableSkeleton"
import { Favorite } from "./page"
const FavoritePageComponent = ({ initialFavoritedProduct }: { initialFavoritedProduct: Favorite[] }) => {

    const { data: favoriteProducts = [], isLoading } = useQuery<Favorite[]>({
        queryKey: ['favorite', initialFavoritedProduct],
        queryFn: async () => await axios.get('/api/favorite').then(res => res.data),
        staleTime: 1000 * 60,
        retry: 3,
        initialData: initialFavoritedProduct
    })


    if (isLoading) return <TableSkeleton title="favorite" />
    if (favoriteProducts!.length < 1) return <MainTitle title="no favorite to show" />
    return (
        <>
            <FavoriteTable favoriteProducts={favoriteProducts!} />
        </>
    )
}

export default FavoritePageComponent
