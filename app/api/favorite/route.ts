import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";




export async function POST(request: NextRequest) {
    const body = await request.json()

    const {productId} = body

    const newFavoriteProduct = await prisma.favorite.create({
        data: {
            productId,
        },
        include:{
            favoriteProduct:true
        }
    })

    if (!newFavoriteProduct)
        return NextResponse.json({ error: "Not Found" }, { status: 404 })
    return NextResponse.json(newFavoriteProduct)
}





export async function GET(request:NextRequest) {
        const favorites = await prisma.favorite.findMany({
            include: {
                favoriteProduct: true, 
            },
        });
        if(!favorites)
            return NextResponse.json({error:"Not Found"},{status:404})

    return NextResponse.json(favorites, { status: 200 });

}