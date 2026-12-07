import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { Role } from "@prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { forbidden, unauthorized } from "../HelpedMethod/helpedMethod";
import { isAdmin } from "@/app/user/helperMethod";
import { getPageSize } from "@/app/helperMethod";

export async function GET(request:NextRequest) {
    const session = await getServerSession(authOptions)
    if (!session)
        return unauthorized()
    if (!isAdmin(session.user.role as Role))
        return forbidden()


    const pageSize = await getPageSize('Users')

    const searchParams = request.nextUrl.searchParams
    const role = searchParams.get('role')
    const validationRole = role && Object.values(Role).includes(role as Role) ? role as Role : undefined 
    const pageParam = searchParams.get('page')||'1'


    const users = await prisma.user.findMany({
        where:{
            ...(validationRole && { role: validationRole })
        },
        take:pageSize,
        skip: (parseInt(pageParam) - 1) * pageSize,
    })

    return NextResponse.json(users)
}