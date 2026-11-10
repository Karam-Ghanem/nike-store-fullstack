import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";


export async function DELETE(request:NextRequest,{params}:{params:Promise<{id:string}>}) {
    
    const {id} = await params
    const orderId = parseInt(id)
    
    const currentOrder = await prisma.order.findUnique({
        where:{
            id:orderId
        }
    })


    if(!currentOrder)
        return NextResponse.json({error:"Not Found !"},{status:404})

    const orderItems = await prisma.orderItem.findMany({
        where:{
            orderId
        }
    })


    if(currentOrder.status=="PAID")
        return NextResponse.json({error:"Can Not Remove PAID Order !"},{status:401})

    const result = await prisma.$transaction(async(prisma)=>{

        for(const orderItem of orderItems){

            const productStockId = orderItem.productStockId
            const currentProductQuantity = orderItem.quantity
            await prisma.productstock.update({
                where:{
                    id:productStockId
                },
                data:{
                    quantity:{
                        increment: currentProductQuantity
                    }
                }
            })
// end increasing quantity
        }
        // end for loop

        await prisma.order.delete({
            where: {
                id: orderId
            }
        })
//end deleting order 
    })
//end transcation


    return NextResponse.json({result})
}


export async function PATCH(request:NextRequest,{params}:{params:Promise<{id:string}>}) {
    
    const body = await request.json()
    const {id} = await params
    const orderId = parseInt(id)
    
    const currentOrder = await prisma.order.findUnique({
        where:{
            id:orderId
        }
    })
    if(currentOrder?.status=="PAID")
        return NextResponse.json({error:"Order Already Paid !"},{status:400})

    if(!currentOrder)
        return NextResponse.json({error:"Not Found !"},{status:404})

    const { status, newPhoneNumber: userPhoneNumber,latitude,longitude,textAddress } = body

    let updatedOrder
    if (latitude&& longitude&& textAddress){
        updatedOrder = await prisma.order.update({
            where: {
                id: orderId
            },
            data: {
                latitude,
                longitude,
                textAddress
            }
        })
    }

    if(status){
        updatedOrder = await prisma.order.update({
            where: {
                id: orderId
            },
            data: {
                status
            }
        })
    }
    if (userPhoneNumber){
        updatedOrder = await prisma.order.update({
            where: {
                id: orderId
            },
            data: {
                userPhoneNumber
            }
        })
    }


    return NextResponse.json({updatedOrder})
}