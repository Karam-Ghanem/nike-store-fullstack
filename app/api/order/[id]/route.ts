import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { badRequest, forbidden, ISADMIN, unauthorized } from "../../HelpedMethod/helpedMethod";
import { isAdmin } from "@/app/user/helperMethod";
import { Role } from "@prisma/client";


export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return unauthorized();
    }

    if (!isAdmin(session.user.role as Role)) {
        return forbidden();
    }

    const { id } = await params;
    const orderId = Number(id);
    if (!Number.isInteger(orderId) || orderId < 1) {
        return badRequest();
    }

    try {
        const result = await prisma.$transaction(async (tx) => {
            // 1. جلب الطلب وعناصره داخل المعاملة قبل الحذف (بسبب onDelete: Cascade)
            const currentOrder = await tx.order.findUnique({
                where: { id: orderId },
                include: { orderItems: true },
            });

            if (!currentOrder) {
                return { status: 'NOT_FOUND_OR_ALREADY_DELETED' as const };
            }

            if (currentOrder.status === 'PAID') {
                return { status: 'PAID_ORDER' as const };
            }

            // 2. حذف ذري مشروط: يرجع count = 1 فقط إذا تم حذفه الآن وهو ليس PAID
            const deleted = await tx.order.deleteMany({
                where: {
                    id: orderId,
                    status: {
                        not: 'PAID',
                    },
                },
            });

            if (deleted.count === 0) {
                return { status: 'NOT_FOUND_OR_ALREADY_DELETED' as const };
            }

            // 3. إعادة الكميات للمخزون بأمان (مرة واحدة فقط عند count === 1)
            for (const orderItem of currentOrder.orderItems) {
                if (orderItem.productStockId && orderItem.quantity > 0) {
                    await tx.productstock.update({
                        where: { id: orderItem.productStockId },
                        data: {
                            quantity: {
                                increment: orderItem.quantity,
                            },
                        },
                    });
                }
            }
            return {
                status: 'DELETED' as const,
                deletedOrderId: orderId,
                deletedCount: deleted.count,
            };
        });

        if (result.status === 'PAID_ORDER') {
            return NextResponse.json(
                { error: 'Cannot delete a paid order' },
                { status: 409 }
            );
        }

        // إذا كان محذوفاً مسبقاً أو غير موجود: نرجع 200 بشكل آمن ومكرر دون زيادة المخزون
        if (result.status === 'NOT_FOUND_OR_ALREADY_DELETED') {
            return NextResponse.json(
                { message: 'Order not found or already deleted', alreadyDeleted: true },
                { status: 200 }
            );
        }

        return NextResponse.json({ result }, { status: 200 });
    } catch  {
        return NextResponse.json(
            { error: 'Failed to delete order' },
            { status: 500 }
        );
    }
}

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
        return unauthorized()
    }

    const { id } = await params
    const orderId = Number(id)
    if (!Number.isInteger(orderId) || orderId <= 0) {
        return NextResponse.json({ error: 'Invalid order ID' }, { status: 400 })
    }

    const currentOrder = await prisma.order.findUnique({
        where: { id: orderId },
    })

    if (!currentOrder) {
        return NextResponse.json({ error: 'Not Found !' }, { status: 404 })
    }

    const isOwner = currentOrder.userId === session.user.id
    const staff = ISADMIN(session.user.role as Role)

    if (!isOwner && !staff) {
        return forbidden()
    }

    const searchParams = request.nextUrl.searchParams
    const editReturnDeadLine = searchParams.get('return-dead-line') === 'true'
    const body = await request.json()

    const {
        status,
        newPhoneNumber: userPhoneNumber,
        latitude,
        longitude,
        textAddress,
        newReturnDeadLine,
    } = body

    if (editReturnDeadLine && !staff) {
        return forbidden()
    }

    if (status && !staff) {
        return forbidden()
    }

    if (!editReturnDeadLine && currentOrder.status === 'PAID') {
        return NextResponse.json({ error: 'Order Already Paid !' }, { status: 400 })
    }

    const data: Record<string, unknown> = {}

    if (latitude !== undefined && longitude !== undefined && textAddress) {
        data.latitude = latitude
        data.longitude = longitude
        data.textAddress = textAddress
    }

    if (status && staff) {
        data.status = 'PAID'
    }

    if (userPhoneNumber) {
        data.userPhoneNumber = userPhoneNumber
    }

    if (editReturnDeadLine && staff && newReturnDeadLine !== undefined) {
        data.returnDeadline = newReturnDeadLine
    }

    if (Object.keys(data).length === 0) {
        return NextResponse.json({ error: 'No valid fields to update' }, { status: 400 })
    }

    const updatedOrder = await prisma.order.update({
        where: { id: currentOrder.id },
        data,
    })

    return NextResponse.json({ updatedOrder })
}


export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    if (!/^\d+$/.test(id)) {
        return NextResponse.json({ error: "Invalid order id" }, { status: 400 })
    }

    const currentOrderId = Number(id)
    if (!Number.isSafeInteger(currentOrderId) || currentOrderId <= 0) {
        return NextResponse.json({ error: "Invalid order id" }, { status: 400 })
    }

    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const currentUser = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: { id: true, role: true },
    })

    if (!currentUser) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const currentOrder = await prisma.order.findUnique({
        where: { id: currentOrderId },
        select: {
            userId: true,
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

    const isOwner = currentOrder.userId === currentUser.id
    const isAdmin = currentUser.role === "ADMIN"

    if (!isOwner && !isAdmin) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    return NextResponse.json(currentOrder.orderItems)
}
