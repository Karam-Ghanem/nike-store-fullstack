import authOptions from "@/app/auth/authOptions"
import { getServerSession } from "next-auth"
import { NextRequest, NextResponse } from "next/server"
import { forbidden, unauthorized } from "../../HelpedMethod/helpedMethod"
import { isAdmin } from "@/app/user/helperMethod"
import { Role } from "@prisma/client"
import prisma from "@/prisma/client"

export async function GET(request: NextRequest) {

    const session = await getServerSession(authOptions)

    if (!session)
        return unauthorized()

    if (!isAdmin(session.user.role as Role))
        return forbidden()

    const returnRequestCount = await prisma.returnRequest.count()

    return NextResponse.json({ returnRequestCount }, { status: 200 })

}