import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const currentReturnRequestId = parseInt(id)
    const body = await request.json()
    const { requestStatus } = body

    const currentReturnRequest = await prisma.returnRequest.findUnique({
        where: {
            id: currentReturnRequestId
        }
    })

    if (!currentReturnRequest)
        return NextResponse.json({ error: 'Not Found' }, { status: 400 })


    const currentOrder = await prisma.order.findUnique({
        where: {
            id: currentReturnRequest?.orderId
        },
        include: {
            orderItems: true
        }
    })

    if (!currentOrder)
        return NextResponse.json({ error: 'Not Found' }, { status: 400 })

    if (currentOrder.status !== 'PAID')
        return NextResponse.json({ error: 'Can Not Do' }, { status: 400 })

    if (currentReturnRequest.requestStatus == 'REJECTED')
        return NextResponse.json({ error: 'Can Not Do' }, { status: 400 })



    let newReturnRequest;
    if (requestStatus == "REJECTED") {

        await prisma.order.update({
            where: {
                id: currentOrder.id
            },
            data: {
                returnRequestStatus: 'REJECTED'
            }
        })
        newReturnRequest = await prisma.returnRequest.update({
            where: {
                id: currentReturnRequestId
            },
            data: {
                requestStatus,
            }
        })

        return NextResponse.json(newReturnRequest)
    }
    else if (requestStatus == "APPROVED") {

        const result = await prisma.$transaction(async (prisma) => {

            newReturnRequest = await prisma.returnRequest.update({
                where: {
                    id: currentReturnRequestId
                },
                data: {
                    requestStatus
                }
            })


            for (const orderItem of currentOrder.orderItems) {
                await prisma.productstock.update({
                    where: {
                        id: orderItem.productStockId //  id المخزون الحقيقي في جدول productstock
                    },
                    data: {
                        quantity: {
                            increment: orderItem.quantity //  الكمية المشتراة في هذا العنصر
                        }
                    }
                })
            }


            await prisma.returnRequest.update({
                where: {
                    id: currentReturnRequestId
                },
                data:{
                    requestStatus
                }
            })


            await prisma.order.update({
                where: {
                    id: currentOrder.id
                },
                data:{
                    returnRequestStatus:'APPROVED'
                }
            })

        })

        return NextResponse.json({result})

    }






}