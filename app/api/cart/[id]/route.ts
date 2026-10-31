import prisma from "@/prisma/client";
import { NextResponse } from "next/server";


interface Props{
    params:Promise<{id:string}>
}
export async function DELETE(request:NextResponse,{params}:Props) {
    const {id} = await params
    const currentCartId = parseInt(id)

    const currentCart = await prisma.cart.findUnique({
        where:{
            id:currentCartId
        }
    })
    if(!currentCart)
        return NextResponse.json({error:"Not Found"},{status:404})
    await prisma.cart.delete({
        where:{
            id:currentCartId
        }
    })
    return NextResponse.json({})
}









export async function PATCH(request:NextResponse,{params}:Props) {
    const body = await request.json()
    const {id} = await params
    const currentProductCartId = parseInt(id)
    const {newQuantity,productId,productStockId} = body
    const currentProduct = await prisma.product.findUnique({
        where:{
            id:productId
        },
    })
    const currentProductStock = await prisma.productstock.findUnique({
        where:{
            id:productStockId
        },
        include:{
            size:true
        }
    })

    if ((currentProductStock?.quantity || 0) <newQuantity)
        return NextResponse.json({error:"No Enough Quantity"},{status:401})

    if(newQuantity==0){
        return NextResponse.json({ error: "Zero Quantity Is Invalid" }, { status: 401 })
    }
    if(!currentProduct)
        return NextResponse.json({error:"Not Found"},{status:404})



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