import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { RequestStatus, Role } from "@prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { badRequest, ISADMIN, notFound, unauthorized } from "../HelpedMethod/helpedMethod";
import { getPageSize } from "@/app/helperMethod";
import { checkRateLimit, orderRateLimit } from "@/lib/ratelimit";




export async function POST(request: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return unauthorized();
    }

//rate limiting
    const rateLimitResponse = await checkRateLimit(
        orderRateLimit,
        `order:${session.user.id}`
    );
    if (rateLimitResponse) {
        return rateLimitResponse;
    }
//rate limiting

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return badRequest();
    }

    const idempotencyKey =
        request.headers.get('idempotency-key')?.trim() || undefined;

    if (idempotencyKey) {
        const existingOrder = await prisma.order.findFirst({
            where: {
                userId: session.user.id,
                idempotencyKey,
            },
        });

        if (existingOrder) {
            return NextResponse.json({ result: existingOrder }, { status: 200 });
        }
    }

    const { endNumberForm, latitude, longitude, textAddress } = (body ?? {}) as {
        endNumberForm?: unknown;
        latitude?: unknown;
        longitude?: unknown;
        textAddress?: unknown;
    };

    if (
        !endNumberForm ||
        typeof latitude !== 'number' ||
        !Number.isFinite(latitude) ||
        typeof longitude !== 'number' ||
        !Number.isFinite(longitude) ||
        typeof textAddress !== 'string' ||
        textAddress.trim().length === 0
    ) {
        return badRequest();
    }

    try {
        const order = await prisma.$transaction(async (tx) => {
            const currentUser = await tx.user.findUnique({
                where: { id: session.user.id },
                include: { activeCoupon: true },
            });

            if (!currentUser) {
                throw new Error('USER_NOT_FOUND');
            }

            const cartItems = await tx.cart.findMany({
                where: { userId: session.user.id },
                include: {
                    productCart: true,
                    productStock: true,
                },
            });

            if (cartItems.length === 0) {
                throw new Error('EMPTY_CART');
            }

            const discountPercentage = currentUser.activeCoupon?.discountedPercentage ?? 0;

            let computedTotalAmount = 0;
            const preparedItems: Array<{
                item: (typeof cartItems)[number];
                unitFinalPrice: number;
            }> = [];

            for (const item of cartItems) {
                if (
                    !item.productStock ||
                    !item.productCart ||
                    !Number.isInteger(item.productQuantity) ||
                    item.productQuantity <= 0
                ) {
                    throw new Error('INVALID_CART_ITEM');
                }

                if (item.productStock.quantity < item.productQuantity) {
                    throw new Error('INSUFFICIENT_STOCK');
                }

                const basePrice = Number(item.productCart.price);
                const canApplyCoupon =
                    discountPercentage > 0 && !item.productCart.isDiscounted;

                const unitFinalPrice = canApplyCoupon
                    ? Number((basePrice - basePrice * (discountPercentage / 100)).toFixed(2))
                    : basePrice;

                computedTotalAmount = Number(
                    (computedTotalAmount + unitFinalPrice * item.productQuantity).toFixed(2)
                );

                preparedItems.push({ item, unitFinalPrice });
            }

            if (!Number.isFinite(computedTotalAmount) || computedTotalAmount < 1) {
                throw new Error('INVALID_TOTAL');
            }

            const newOrder = await tx.order.create({
                data: {
                    latitude,
                    longitude,
                    textAddress: textAddress.trim(),
                    totalAmount: computedTotalAmount,
                    status: 'PENDING',
                    userPhoneNumber: String(endNumberForm),
                    userId: session.user.id,
                    idempotencyKey,
                },
            });

            for (const { item, unitFinalPrice } of preparedItems) {
                const updatedStock = await tx.productstock.updateMany({
                    where: {
                        id: item.productStockId,
                        quantity: {
                            gte: item.productQuantity,
                        },
                    },
                    data: {
                        quantity: {
                            decrement: item.productQuantity,
                        },
                    },
                });

                if (updatedStock.count === 0) {
                    throw new Error('INSUFFICIENT_STOCK');
                }

                await tx.orderItem.create({
                    data: {
                        priceAtPurchase: unitFinalPrice,
                        orderId: newOrder.id,
                        productId: item.productId,
                        productStockId: item.productStockId,
                        quantity: item.productQuantity,
                    },
                });
            }

            await tx.cart.deleteMany({
                where: { userId: session.user.id },
            });

            if (currentUser.activeCouponId) {
                await tx.user.update({
                    where: { id: currentUser.id },
                    data: {
                        isUsedCoupon: false,
                        activeCouponId: null,
                        ownedCoupons: {
                            connect: { id: currentUser.activeCouponId },
                        },
                    },
                });
            } else if (currentUser.isUsedCoupon) {
                await tx.user.update({
                    where: { id: currentUser.id },
                    data: { isUsedCoupon: false },
                });
            }

            return newOrder;
        });

        return NextResponse.json({ result: order }, { status: 201 });
    } catch (error) {
        const isUniqueViolation =
            typeof error === 'object' &&
            error !== null &&
            'code' in error &&
            (error as { code?: string }).code === 'P2002';

        if (isUniqueViolation && idempotencyKey) {
            const existingOrder = await prisma.order.findFirst({
                where: {
                    userId: session.user.id,
                    idempotencyKey,
                },
            });

            if (existingOrder) {
                return NextResponse.json({ result: existingOrder }, { status: 200 });
            }
        }

        if (error instanceof Error) {
            if (
                error.message === 'EMPTY_CART' ||
                error.message === 'INVALID_CART_ITEM' ||
                error.message === 'INVALID_TOTAL'
            ) {
                return badRequest();
            }
            if (error.message === 'INSUFFICIENT_STOCK') {
                return NextResponse.json(
                    { error: 'Quantity Not Exist' },
                    { status: 409 }
                );
            }
            if (error.message === 'USER_NOT_FOUND') {
                return notFound();
            }
        }

        return NextResponse.json(
            { error: 'Error 500' },
            { status: 500 }
        );
    }
}


export async function GET(request: NextRequest) {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
        return unauthorized()
    }

    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get('status')
    const validationStatus =
        status === 'PAID' || status === 'PENDING' ? status : undefined

    const user = searchParams.get('user')?.trim()
    const orderByWord = searchParams.get('orderBy') || ''
    const myPurchases = searchParams.get('myPurchases') === 'true'
    const myOrders = searchParams.get('myOrders') === 'true'
    const isPersonalQuery = myPurchases || myOrders

    if (!isPersonalQuery && !ISADMIN(session.user.role as Role)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }


    const returnStatus = searchParams.get('return-status')
    const validReturnStatus =
        returnStatus && Object.values(RequestStatus).includes(returnStatus as RequestStatus)
            ? (returnStatus as RequestStatus)
            : undefined

    const page = Math.max(1, Number.parseInt(searchParams.get('page') || '1', 10) || 1)

    const pageSizeKey = myPurchases
        ? 'My Purchases'
        : myOrders
            ? 'My Orders'
            : 'Dashboard Orders'
    const take = await getPageSize(pageSizeKey)
    const skip = (page - 1) * take

    const orderBy =
        orderByWord === 'totalAmount_ASC'
            ? { totalAmount: 'asc' as const }
            : orderByWord === 'totalAmount_DESC'
                ? { totalAmount: 'desc' as const }
                : { createdAt: 'desc' as const }

    const orders = await prisma.order.findMany({
        where: {
            ...(isPersonalQuery && { userId: session.user.id }),
            ...(validationStatus && { status: validationStatus }),
            ...(!isPersonalQuery && user && { user: { name: user } }),
            ...(validReturnStatus && { returnRequestStatus: validReturnStatus }),
        },
        orderBy,
        take,
        skip,
        include: {
            returnRequests: true,
            user: {
                select: { id: true, name: true, email: true },
            },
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
    return NextResponse.json(orders)
}




