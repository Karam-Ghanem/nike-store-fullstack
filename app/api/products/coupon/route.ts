import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { badRequest, notFound, unauthorized } from "../../HelpedMethod/helpedMethod";
import authOptions from "@/app/auth/authOptions";





export async function PATCH(request: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session) return unauthorized();

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return badRequest();
    }

    const couponValue =
        typeof (body as { couponValue?: unknown })?.couponValue === 'string'
            ? (body as { couponValue: string }).couponValue.trim()
            : '';

    if (!couponValue) {
        return badRequest();
    }

    const currentCoupon = await prisma.coupon.findUnique({
        where: { couponValue },
    });

    if (!currentCoupon) {
        return notFound();
    }

    const currentUser = await prisma.user.findUnique({
        where: { id: session.user.id },
        include: { ownedCoupons: true },
    });

    if (!currentUser) {
        return notFound();
    }

    // Idempotency: إذا كان نفس الكوبون مفعّلاً حالياً عند المستخدم
    if (currentUser.activeCouponId === currentCoupon.id) {
        return NextResponse.json(
            {
                user: currentUser,
                discountedPercentage: currentCoupon.discountedPercentage || 0,
                alreadyApplied: true,
            },
            { status: 200 }
        );
    }

    // منع إعادة استخدام كوبون سبق واستُخدم
    const alreadyUsed = currentUser.ownedCoupons.some(
        (coupon) => coupon.id === currentCoupon.id
    );
    if (alreadyUsed) {
        return badRequest();
    }

    // تفعيل ذري مشروط (فقط إذا لم يكن هناك كوبون نشط آخر بنفس اللحظة)
    const activated = await prisma.user.updateMany({
        where: {
            id: currentUser.id,
            activeCouponId: null,
        },
        data: {
            isUsedCoupon: true,
            activeCouponId: currentCoupon.id,
        },
    });

    if (activated.count === 0) {
        return NextResponse.json(
            { error: 'A coupon is already active for this user.'},
            { status: 409 }
        );
    }

    const updatedUser = await prisma.user.findUnique({
        where: { id: currentUser.id },
    });

    return NextResponse.json(
        {
            user: updatedUser,
            discountedPercentage: currentCoupon.discountedPercentage || 0,
            alreadyApplied: false,
        },
        { status: 200 }
    );
}