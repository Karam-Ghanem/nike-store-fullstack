import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";

interface Props{
    params:Promise<{id:string}>
}
export async function DELETE(request:NextRequest,{params}:Props) {
    const {id} = await params
    const currentId = parseInt(id)
    const currentSize = await prisma.size.findUnique({
        where:{
            id:currentId
        }
    })
    if(!currentSize)
        return NextResponse.json({error:"Not Found"},{status:404})
    await prisma.size.delete({
        where:{
            id:currentId
        }
    })
    return NextResponse.json({})
}