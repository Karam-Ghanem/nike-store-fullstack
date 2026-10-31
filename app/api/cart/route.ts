import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";





export async function POST(request: NextRequest) {
    const session = await getServerSession(authOptions)
    const currentUser = await prisma.user.findUnique({
        where: {
            email: session?.user?.email || ''
        }
    })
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
        return NextResponse.json({ error: "Product Stock Not Found" }, { status: 404 });
    }

    if (currentStocks.quantity < chosenQuantity) {
        return NextResponse.json({ error: "No Enough Quantity" }, { status: 400 });
    }

    const currentProduct = await prisma.product.findUnique({
        where: {
            id: productId,
        },
    });

    if (!currentProduct) {
        return NextResponse.json({ error: "Product Not Found" }, { status: 404 });
    }

    const newProductCart = await prisma.cart.upsert({
        where: {
            userId_productStockId: {
                userId: currentUser?.id||"",
                productStockId: selectedProductStockId,
            },
        },
        update: {
            productQuantity: {
                increment: chosenQuantity,
            },
        },
        create: {
            userId: currentUser?.id||"",
            productId: productId,
            productStockId: selectedProductStockId,
            productQuantity: chosenQuantity,
        },
    });
    return NextResponse.json(newProductCart)

}




export async function GET(request:NextRequest) {
    const session = await getServerSession(authOptions)
    const currentUser = await prisma.user.findUnique({
        where:{
            email:session?.user?.email||''
        }
    })
    if(!currentUser)
        return NextResponse.json({ error: "User Not Found !" }, { status: 404 })

    const cartUser = await prisma.cart.findMany({
        where:{
            user:{
                email:session?.user?.email
            },
            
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
        return NextResponse.json({ error: "Cart Not Found !" }, { status: 404 })

    return NextResponse.json(cartUser)
}