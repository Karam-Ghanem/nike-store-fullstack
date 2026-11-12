import prisma from "@/prisma/client";
import { Role } from "@prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request:NextRequest) {

    const searchParams = request.nextUrl.searchParams
    const role = searchParams.get('role')
    // const validationRole = (role=="ADMIN" || role=="SUPERADMIN" || role=="USER") ? role : undefined 
    const validationRole = role && Object.values(Role).includes(role as Role) ? role as Role : undefined 

    const session = await getServerSession()
    
    const currentUser = await prisma.user.findUnique({
        where:{
            email:session?.user?.email||''
        }
    })
    if(currentUser?.role=='USER')
        return NextResponse.json({error:'Not Authorization'},{status:401})

    const users = await prisma.user.findMany({
        where:{
            ...(validationRole && { role: validationRole })
        }
    })

    return NextResponse.json(users)
}