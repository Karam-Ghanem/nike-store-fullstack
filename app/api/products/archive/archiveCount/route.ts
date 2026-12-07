import authOptions from "@/app/auth/authOptions"
import { getServerSession } from "next-auth"
import { isAdmin } from "@/app/user/helperMethod"
import { Role } from "@prisma/client"
import prisma from "@/prisma/client"
import { NextRequest, NextResponse } from "next/server"
import { forbidden, unauthorized } from "@/app/api/HelpedMethod/helpedMethod"


export async function GET(request: NextRequest) {


    const session = await getServerSession(authOptions)

    if (!session)
        return unauthorized()

    if (!isAdmin(session.user.role as Role))
        return forbidden()

    const archiveCount = await prisma.product.count({
        where:{
            isArchived:true
        }
    })

    return NextResponse.json({ archiveCount }, { status: 200 })
}