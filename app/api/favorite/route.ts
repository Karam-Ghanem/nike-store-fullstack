import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";




export async function POST(request: NextRequest) {
    const session =await getServerSession(authOptions)
    const body = await request.json()

    const {productId} = body

    const currentuser = await prisma.user.findUnique({
        where:{
            email:session?.user?.email||''
        }
    })
    if(!currentuser)
        return NextResponse.json({ error: "User not found" }, { status: 404 });

    const newFavoriteProduct = await prisma.favorite.create({
        data: {
            productId,
            userId:currentuser.id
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
    const session = await getServerSession(authOptions)
        const favorites = await prisma.favorite.findMany({
            where:{
                user:{
                    email:session?.user?.email
                }
            },
            include: {
                favoriteProduct: true, 
            },
        });
        if(!favorites)
            return NextResponse.json({error:"Not Found"},{status:404})

    return NextResponse.json(favorites, { status: 200 });

}