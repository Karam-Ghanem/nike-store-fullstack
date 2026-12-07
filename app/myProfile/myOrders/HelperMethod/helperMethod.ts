import authOptions from "@/app/auth/authOptions"
import { getPageSize } from "@/app/helperMethod"
import prisma from "@/prisma/client"
import { getServerSession } from "next-auth"

export const getInitialMyOrders = async()=>{
    const session = await getServerSession(authOptions)
    if(!session)
        return []

    const pageSize = await getPageSize('My Orders')

    const myOrders = await prisma.order.findMany({
        where:{
            userId:session?.user.id
        },
        include:{
            user:true,
            orderItems:true
        },
        take:pageSize,
        skip:0
    })

    const formattedOrders = myOrders.map((order) => ({
        ...order,
        totalAmount: Number(order.totalAmount),
    }));

    return formattedOrders
}