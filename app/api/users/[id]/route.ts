import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { useId } from "react";



export async function PATCH(request:NextRequest,{params}:{params:Promise<{id:string}>}) {
    const session = await getServerSession()
    const CurrentuserAdmin = await prisma.user.findUnique({
        where:{
            email:session?.user?.email||""
        }
    })
    


    const {id} = await params
    const body  = await request.json()



    if (CurrentuserAdmin?.role != "SUPERUSER")
        return NextResponse.json({ error:"Unauthorized User"},{status:401})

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