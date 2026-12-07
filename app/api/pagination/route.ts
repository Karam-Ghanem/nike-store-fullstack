import { isAdmin } from "@/app/user/helperMethod";
import { badRequest, forbidden, unauthorized } from "../HelpedMethod/helpedMethod";
import { getServerSession } from "next-auth";
import { Role } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/client";
import authOptions from "@/app/auth/authOptions";

export async function GET(request: NextRequest) {
    const session = await getServerSession(authOptions);
    if(!session)
        return unauthorized()
    if(!isAdmin(session.user.role as Role))
        return forbidden()


    const paginations = await prisma.pagination.findMany()

    return NextResponse.json(paginations)
}




export async function PATCH(request:NextRequest) {

    const session = await getServerSession(authOptions);
    if(!session)
        return unauthorized()

    if(!isAdmin(session.user.role as Role))
        return forbidden()

    const body = await request.json();

    const { newPageSize, paginationId } = body;
    
    if (newPageSize < 1 || !Number.isInteger(paginationId) || !Number.isInteger(newPageSize) || !paginationId ||!newPageSize ||paginationId<0) {
        return badRequest()
    }

    const updatedPagination = await prisma.pagination.update({
        where: {
            id: paginationId
        },
        data: {
            pageSize: newPageSize
        }
    })

    return NextResponse.json(updatedPagination)
}