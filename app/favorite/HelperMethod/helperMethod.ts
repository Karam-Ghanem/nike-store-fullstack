import authOptions from "@/app/auth/authOptions"
import prisma from "@/prisma/client"
import { getServerSession } from "next-auth"

export const getInitialFavoritedProduct = async()=>{
    const session = await getServerSession(authOptions)

    const favoritedProducts = await prisma.favorite.findMany({
        where:{
            userId:session?.user.id
        },
        include:{
            favoriteProduct:true,
            user:true,
        }
    })
    return favoritedProducts
}