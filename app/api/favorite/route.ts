import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { notFound, unauthorized } from "../HelpedMethod/helpedMethod";




export async function POST(request: NextRequest) {
    const session =await getServerSession(authOptions)
    if(!session)
        return unauthorized()

    const body = await request.json()

    const {productId} = body


    const newFavoriteProduct = await prisma.favorite.create({
        data: {
            productId,
            userId:session.user.id
        },
        include:{
            favoriteProduct:true
        }
    })

    if (!newFavoriteProduct)
        return notFound()
    
    return NextResponse.json(newFavoriteProduct)
}





export async function GET(request:NextRequest) {
    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()

        const favorites = await prisma.favorite.findMany({
            where:{
                userId:session.user.id
            },
            include: {
                favoriteProduct: true, 
            },
        });

        if(!favorites)
            return notFound()

    return NextResponse.json(favorites, { status: 200 });

}