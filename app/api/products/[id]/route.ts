import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { createProductSchema, editProductSchema } from "../route";

interface Props{
    params:Promise<{id:string}>
}

export async function DELETE(request:NextRequest,{params}:Props) {
    const {id} = await params
    const currentId = parseInt(id)
    const currentProduct = await prisma.product.findUnique({
        where:{
            id:currentId
        }
    })
    if(!currentProduct)
        return NextResponse.json({error:'not found !'},{status:404})
    await prisma.product.delete({
        where:{
            id:currentId
        }
    })
   return NextResponse.json({})
}

export async function PATCH(request:NextRequest,{params}:Props) {
    const body = await request.json()
    const {id} = await params
    const currentId = parseInt(id)
    const validation = editProductSchema.safeParse(body)
    if(!validation.success)
        return NextResponse.json({error:validation.error.format()},{status:400})

    const currentProduct = await prisma.product.findUnique({
        where:{
            id:currentId
        }
    })

    if(!currentProduct)
        return NextResponse.json({error:"Not Found !"},{status:404})
    const updatedProduct = await prisma.product.update({
        where:{
            id:currentId
        },
        data:{
            name:body.name,
            description:body.description,
            price:body.price,
            image:body.image,
        }
    })
    return NextResponse.json(updatedProduct)
}