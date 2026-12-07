import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { badRequest, notFound, unauthorized } from "../HelpedMethod/helpedMethod";





export async function POST(request: NextRequest) {
    const session = await getServerSession(authOptions)

    if(!session)
        return unauthorized()
    
    const body = await request.json();
    const { productId, chosenQuantity, selectedProductStockId } = body;


    const currentStocks = await prisma.productstock.findUnique({
        where: {
            id: selectedProductStockId,
        },
        include: {
            size: true,
        },
    });

    if (!currentStocks) {
        return notFound()
    }

    if (currentStocks.quantity < chosenQuantity) {
        return badRequest()
    }

    const currentProduct = await prisma.product.findUnique({
        where: {
            id: productId,
        },
    });

    if (!currentProduct) {
        return notFound()
    }

    const newProductCart = await prisma.cart.upsert({
        where: {
            userId_productStockId: {
                userId: session.user.id,
                productStockId: selectedProductStockId,
            },
        },
        update: {
            productQuantity: {
                increment: chosenQuantity,
            },
        },
        create: {
            userId: session.user.id,
            productId,
            productStockId: selectedProductStockId,
            productQuantity: chosenQuantity,
        },
    });
    return NextResponse.json(newProductCart)

}




export async function GET(request:NextRequest) {

    const session = await getServerSession(authOptions)

    if(!session)
        return unauthorized()
    


    const cartUser = await prisma.cart.findMany({
        where:{
            userId:session.user.id
        },
        include:{
            productCart:true,
            productStock:{
                include:{
                    size:true
                }
            }
        }
    })
    if(!cartUser)
        return notFound()

    return NextResponse.json(cartUser)
}