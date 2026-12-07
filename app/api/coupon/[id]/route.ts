import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { couponSchema } from "../route";
import { getServerSession } from "next-auth";
import { badRequest, forbidden, unauthorized } from "../../HelpedMethod/helpedMethod";
import { isAdmin } from "@/app/user/helperMethod";
import { Role } from "@prisma/client";
import authOptions from "@/app/auth/authOptions";

interface Props{
    params:Promise<{id:string}>
}


export async function DELETE(request:NextRequest,{params}:Props){
    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()
    if(!isAdmin(session.user.role as Role))
        return forbidden()

    const {id} = await params
    const currentId = Number(id)
    if(!Number.isInteger(currentId) || currentId<1)
        return badRequest()

    const currentCoupon = await prisma.coupon.findUnique({
        where:{
            id:currentId
        }
    })

    if(!currentCoupon)
        return NextResponse.json({error:"NotFound"},{status:404})

    await prisma.coupon.delete({
        where:{
            id:currentId
        }
    })
    return NextResponse.json({})
}


import { strictRateLimit, checkRateLimit } from '@/lib/ratelimit';

export async function PATCH(request: NextRequest, { params }: Props) {
    const session = await getServerSession(authOptions);
    if (!session) return unauthorized();
    if (!isAdmin(session.user.role as Role)) return forbidden();

    const rateLimitResponse = await checkRateLimit(
        strictRateLimit,
        `admin-coupon:${session.user.id}`
    );


    
    if (rateLimitResponse) return rateLimitResponse;

    const { id } = await params;
    const currentId = Number(id);
    if (!Number.isInteger(currentId) || currentId < 1) {
        return badRequest();
    }

    const body = await request.json();
    const validation = couponSchema.safeParse(body);
    if (!validation.success) {
        return NextResponse.json(
            { error: validation.error.format() },
            { status: 400 }
        );
    }

    const currentCoupon = await prisma.coupon.findUnique({
        where: { id: currentId },
    });
    if (!currentCoupon) {
        return NextResponse.json({ error: 'NotFound' }, { status: 404 });
    }

    const { couponValue, discountedPercentage } = validation.data;
    const updatedCouponValue = await prisma.coupon.update({
        where: { id: currentId },
        data: {
            couponValue,
            discountedPercentage,
        },
    });

    return NextResponse.json(updatedCouponValue);
}