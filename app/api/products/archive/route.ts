import { forbidden, unauthorized } from "@/app/api/HelpedMethod/helpedMethod";
import authOptions from "@/app/auth/authOptions";
import { getServerSession } from "next-auth";

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/client";
import { isAdmin } from "@/app/user/helperMethod";
import { Role } from "@prisma/client";
import { getPageSize } from "@/app/helperMethod";

export async function GET(request: NextRequest) {


    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()
    if(!isAdmin(session.user.role as Role))
        return forbidden()
    

    const searchParams = request.nextUrl.searchParams
    const pageParam  = searchParams.get('page')||'1'
    const pageSize = await getPageSize('Archive')
    const products = await prisma.product.findMany({
        where: {
            isArchived: true
        },
        take:pageSize,
        skip:(parseInt(pageParam) - 1)*pageSize,
        orderBy: { createdAt: "desc" },
    })

    return NextResponse.json( products ,{ status: 200 }
)
}