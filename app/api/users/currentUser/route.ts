import prisma from "@/prisma/client"
import { getServerSession } from "next-auth"
import { NextRequest, NextResponse } from "next/server"



export async function GET(request: NextRequest) {
    const session = await getServerSession()

    const currentUser = await prisma.user.findUnique({
        where: {
            email:session?.user?.email||''
        },
        include:{
            usedCoupons:true,
        }
    })

    if (!currentUser)
        return NextResponse.json({ error: 'Not Found' }, { status: 404 })

    return NextResponse.json(currentUser)
}