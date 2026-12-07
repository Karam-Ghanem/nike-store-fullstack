import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { badRequest, notFound, unauthorized } from "../../HelpedMethod/helpedMethod";


interface Props{
    params:Promise<{id:string}>
}
export async function DELETE(request:NextRequest,{params}:Props) {

    const session = await getServerSession(authOptions)

    if(!session)
        return unauthorized()

    const {id} = await params
    const currentCartId = Number(id)

    if(!Number.isInteger(currentCartId) || currentCartId<1)
        return badRequest()

    const currentCart = await prisma.cart.findUnique({
        where:{
            id:currentCartId,
            userId:session.user.id
        }
    })
    if(!currentCart)
        return notFound()

    await prisma.cart.delete({
        where:{
            id:currentCartId
        }
    })
    return NextResponse.json({})
}









export async function PATCH(request:NextRequest,{params}:Props) {

    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()

    const body = await request.json()
    const {id} = await params
    const currentProductCartId = Number(id)

    if (!Number.isInteger(currentProductCartId) || currentProductCartId < 1)
        return badRequest()

    const {newQuantity,productId,productStockId} = body

    if (newQuantity == 0 || (!Number.isInteger(productId) || productId < 1) || (!Number.isInteger(productStockId) || productStockId < 1))
        return badRequest()

    const currentProduct = await prisma.product.findUnique({
        where:{
            id:productId
        },
    })

    if (!currentProduct)
        return notFound()

    const currentProductStock = await prisma.productstock.findUnique({
        where:{
            id:productStockId
        },
        include:{
            size:true
        }
    })

    if (!currentProductStock)
        return notFound()

    if (currentProductStock.quantity<newQuantity )
        return badRequest()




    const newProductCart = await prisma.cart.update({
        where:{
            id: currentProductCartId
        },
        data:{
            productQuantity:newQuantity
        }
    })
    return NextResponse.json(newProductCart)
}