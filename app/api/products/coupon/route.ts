import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";


export async function PATCH(request: NextRequest) {
    try {
        const session = await getServerSession();
        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { couponValue } = body;

        if (!couponValue || typeof couponValue !== "string") {
            return NextResponse.json(
                { error: "Invalid coupon value" },
                { status: 400 }
            );
        }

        const currentUser = await prisma.user.findUnique({
            where: {
                email: session.user.email,
            },
            include: {
                usedCoupons: true,
            },
        });

        if (!currentUser) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const usedCoupons = currentUser.usedCoupons || [];
        const alreadyUsed = usedCoupons.some(
            (coupon) => coupon.couponValue === couponValue
        );

        if (alreadyUsed) {
            return NextResponse.json({ error: "Can Not Do It" }, { status: 400 });
        }

        const currentCoupon = await prisma.coupon.findUnique({
            where: {
                couponValue: couponValue,
            },
        });

        if (!currentCoupon) {
            return NextResponse.json({ error: "Not Found" }, { status: 404 });
        }

        const discountedPercentage = currentCoupon.discountedPercentage || 0;

        const result = await prisma.$transaction(async (tx) => {
            const updatedUser = await tx.user.update({
                where: {
                    id: currentUser.id,
                },
                data: {
                    isUsedCoupon: true,
                    usedCoupons: {
                        connect: { id: currentCoupon.id },
                    },
                },
            });

            const allProducts = await tx.product.findMany({
                where: {
                    isArchived: false,
                },
            });

            for (const product of allProducts) {
                const { id, price } = product;
                const priceAfterCoupon = Number(
                    (price - price * (discountedPercentage / 100)).toFixed(2)
                );

                await tx.product.update({
                    where: {
                        id,
                    },
                    data: {
                        priceAfterCoupon,
                    },
                });
            }

            return {
                user: updatedUser,
                discountedPercentage,
                updatedProductsCount: allProducts.length,
            };
        });

        return NextResponse.json({ result }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}