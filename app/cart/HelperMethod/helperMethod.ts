import authOptions from "@/app/auth/authOptions"
import prisma from "@/prisma/client"
import { getServerSession } from "next-auth"

export const getInitialProductsCart = async()=>{
    const session = await getServerSession(authOptions)

    const productsCart = await prisma.cart.findMany({
        where:{
            userId:session?.user.id
        },
        include:{
            productStock:{
                include:{
                    size:true
                }
            },
            productCart:true,

        }
    })

    return productsCart
}