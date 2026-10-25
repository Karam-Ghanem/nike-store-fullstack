import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";


interface Props{
    params:Promise<{id:string}>
}


export async function DELETE(request: NextRequest, { params }: Props) {

    const { id } = await params

    const currentId = parseInt(id)

    console.log("**************"+currentId)

    const currentFavoriteProduct = await prisma.favorite.findUnique({
        where: {
            id: currentId
        }
    })

    if (!currentFavoriteProduct)
        return NextResponse.json({ error: "Not Found" }, { status: 404 })
    await prisma.favorite.delete({
        where: {
            id: currentId
        }
    })

    return NextResponse.json({})
}