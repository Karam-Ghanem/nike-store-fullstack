import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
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
    
    const searchParams = request.nextUrl.searchParams
    const editReturnDeadLine = searchParams.get('return-dead-line')
    const body = await request.json()
    const {id} = await params
    const orderId = parseInt(id)
    
    const currentOrder = await prisma.order.findUnique({
        where:{
            id:orderId
        }
    })
    if(!editReturnDeadLine&&currentOrder?.status=="PAID")
        return NextResponse.json({error:"Order Already Paid !"},{status:400})

    if(!currentOrder)
        return NextResponse.json({error:"Not Found !"},{status:404})

    const { status, newPhoneNumber: userPhoneNumber, latitude, longitude, textAddress, newReturnDeadLine } = body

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
    if (editReturnDeadLine){
        updatedOrder = await prisma.order.update({
            where:{
                id:currentOrder.id
            },
            data:{
                returnDeadline: newReturnDeadLine
            }
        })
    }


    return NextResponse.json({updatedOrder})
}

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const currentOrderId = Number(id)

    if (!Number.isInteger(currentOrderId) || currentOrderId <= 0) {
        return NextResponse.json({ error: "Invalid order id" }, { status: 400 })
    }

    const session = await getServerSession()
    if (!session?.user?.email) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const currentUser = await prisma.user.findUnique({
        where: { email: session.user.email },
    })

    if (!currentUser) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const currentOrder = await prisma.order.findUnique({
        where: { id: currentOrderId },
        include: {
            orderItems: {
                include: {
                    product: true,
                    productStock: {
                        include: { size: true },
                    },
                },
            },
        },
    })

    if (!currentOrder) {
        return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }



    return NextResponse.json(currentOrder.orderItems)
}