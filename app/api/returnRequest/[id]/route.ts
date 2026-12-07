import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { badRequest, forbidden, notFound, unauthorized } from "../../HelpedMethod/helpedMethod";
import { isAdmin } from "@/app/user/helperMethod";
import { Role } from "@prisma/client";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {

    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()
    
    if(!isAdmin(session.user.role as Role))
        return forbidden()

    const { id } = await params
    const currentReturnRequestId = Number(id)

    if (!currentReturnRequestId || !Number.isInteger(currentReturnRequestId) ||currentReturnRequestId<1 )
        return badRequest()

    const body = await request.json()
    const { requestStatus } = body
    if (requestStatus != 'REJECTED' && requestStatus !='APPROVED')
        return badRequest()

    const currentReturnRequest = await prisma.returnRequest.findUnique({
        where: {
            id: currentReturnRequestId,
            requestStatus:{
                not:'REJECTED'
            }
        }
    })

    if (!currentReturnRequest)
        return notFound()


    const currentOrder = await prisma.order.findUnique({
        where: {
            id: currentReturnRequest.orderId,
            status:'PAID',
        },
        include: {
            orderItems: true
        }
    })

    if (!currentOrder)
        return notFound()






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