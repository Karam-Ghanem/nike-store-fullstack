import authOptions from "@/app/auth/authOptions";
import { getServerSession } from "next-auth";
import {unauthorized } from "../../HelpedMethod/helpedMethod";
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/client";

export async function GET(request:NextRequest) {
    const session = await getServerSession(authOptions)

    if(!session)
        return unauthorized()

    const searchParams =  request.nextUrl.searchParams
    const myPurchasesParam = searchParams.get('myPurchases')||undefined
    const myOrdersParam = searchParams.get('myOrders')||undefined
    let orderCount = undefined
    if(myPurchasesParam)
        orderCount = await prisma.order.count({
            where:{
                userId:session.user.id,
                status:'PAID'
            }
    })

    else if(myOrdersParam){
        orderCount = await prisma.order.count({
            where:{
                userId:session.user.id
            }
        })
    }
    else{
        orderCount = await prisma.order.count()
    }

    return NextResponse.json({orderCount},{status:200})

}