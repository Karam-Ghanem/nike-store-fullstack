import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";





export async function POST(request: NextRequest) {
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
        where:{
            productStockId:selectedProductStockId
        },
        update:{
            productQuantity:{
                increment:chosenQuantity
            }
        },
        create:{
            productStockId:selectedProductStockId,
            productQuantity:chosenQuantity,
            productId:productId
        }
    })
    return NextResponse.json(newProductCart)

}