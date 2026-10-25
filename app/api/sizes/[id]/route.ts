import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { sizesSchema } from "../route";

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






export async function PATCH(request: NextRequest, { params }: Props) {
    const body = await request.json()
    const { id } = await params
    const currentId = parseInt(id)
    const currentSize = await prisma.coupon.findUnique({
        where: {
            id: currentId
        }
    })
    const validation = sizesSchema.safeParse(body)
    if (!validation.success)
        return NextResponse.json({ error: validation.error.format() }, { status: 400 })

    if (!currentSize)
        return NextResponse.json({ error: "NotFound" }, { status: 404 })


    const { value } = body
    const updatedSizeValue = await prisma.size.update({
        where: {
            id: currentId
        },
        data: {
            value
        }
    })
    return NextResponse.json(updatedSizeValue)
}