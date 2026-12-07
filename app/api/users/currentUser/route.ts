import authOptions from "@/app/auth/authOptions"
import prisma from "@/prisma/client"
import { getServerSession } from "next-auth"
import { NextRequest, NextResponse } from "next/server"
import { notFound, unauthorized } from "../../HelpedMethod/helpedMethod"



export async function GET(request: NextRequest) {

    const session = await getServerSession(authOptions)

    if(!session)
        return unauthorized()

    const currentUser = await prisma.user.findUnique({
        where: {
            id:session.user.id
        },
        include:{
            ownedCoupons:true,
            activeCoupon:true,
            review:true,
        }
    })

    if (!currentUser)
        return notFound()

    return NextResponse.json(currentUser)
}