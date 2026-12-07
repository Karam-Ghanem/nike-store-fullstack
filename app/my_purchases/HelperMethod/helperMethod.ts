import { unauthorized } from "@/app/api/HelpedMethod/helpedMethod";
import authOptions from "@/app/auth/authOptions";
import { getPageSize } from "@/app/helperMethod";
import prisma from "@/prisma/client"
import { getServerSession } from "next-auth";

export const getInitialPurchases = async()=>{
    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()
    
    const pageSize = await getPageSize('My Purchases')
    const myPurchases = await prisma.order.findMany({
        where:{
            ...(session?.user.role=='USER' &&{userId:session.user.id}),
            status:'PAID',
        },
        include: {
            orderItems: true,
            returnRequests: true,
            user: true
        },
        take: pageSize,
        skip:0,
    })

    const formattedmyPurchases = myPurchases.map((order) => ({
        ...order,
        totalAmount: Number(order.totalAmount),
    }));

    
    return formattedmyPurchases
}