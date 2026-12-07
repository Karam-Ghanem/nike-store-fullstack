import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { forbidden, unauthorized } from "../../HelpedMethod/helpedMethod";



export async function PATCH(request:NextRequest,{params}:{params:Promise<{id:string}>}) {
    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()

    if(session?.user.role!=='SUPERUSER')
        return forbidden()

    
    const {id} = await params
    const body  = await request.json()


    const currentUserWhichWeNeedToChangeRole = await prisma.user.findUnique({
        where:{
            id
        }
    })

    if (!currentUserWhichWeNeedToChangeRole)
        return NextResponse.json({error:"User Not Found !"},{status:404})



    const {newUserRole} = body

    const userWithNewRole = await prisma.user.update({
        where:{
            id,
        },
        data:{
            role: newUserRole
        }
    })

    return NextResponse.json(userWithNewRole)
}

