import authOptions from "@/app/auth/authOptions"
import { getServerSession } from "next-auth"
import { forbidden, unauthorized } from "../../HelpedMethod/helpedMethod"
import { isAdmin } from "@/app/user/helperMethod"
import { Role } from "@prisma/client"
import prisma from "@/prisma/client"
import { NextRequest, NextResponse } from "next/server"


export async function GET(request: NextRequest) {


    const session = await getServerSession(authOptions)

    if (!session)
        return unauthorized()

    if (!isAdmin(session.user.role as Role))
        return forbidden()

    const discountsCount = await prisma.discountProcess.count()

    return NextResponse.json({ discountsCount }, { status: 200 })
}