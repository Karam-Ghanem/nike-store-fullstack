import authOptions from "@/app/auth/authOptions"
import { getPageSize } from "@/app/helperMethod"
import { isAdmin } from "@/app/user/helperMethod"
import prisma from "@/prisma/client"
import { Role } from "@prisma/client"
import { getServerSession } from "next-auth"

export const getInitialDashboardOrders = async()=>{

    const session = await getServerSession(authOptions)
    if (!session)
        return []

    if (!isAdmin(session.user.role as Role))
        return []

    const pageSize = await getPageSize('Dashboard Orders')
    const dashboardOrders = await prisma.order.findMany({
        include:{
            orderItems:true,
            returnRequests:true,
            user:true
        },
        take: pageSize,
        skip:0
    })

    const formattedOrders = dashboardOrders.map((order) => ({
        ...order,
        totalAmount: Number(order.totalAmount),
    }));

    return formattedOrders
}