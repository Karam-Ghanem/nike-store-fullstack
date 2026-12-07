import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import {z} from 'zod'
import { forbidden, unauthorized } from "../HelpedMethod/helpedMethod";
import { isAdmin } from "@/app/user/helperMethod";
import { Role } from "@prisma/client";


export const couponSchema = z.object({
    couponValue:z.string().min(3).max(40),
    discountedPercentage:z.int().min(1).max(99)
})

export async function POST(request:NextRequest) {

    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()
    if(!isAdmin(session.user.role as Role))
        return forbidden()

    const body = await request.json()

    const validation = couponSchema.safeParse(body)
    if(!validation.success)
        return NextResponse.json({error:validation.error.format()},{status:400})

    const { couponValue, discountedPercentage } = validation.data

    const newCoupon = await prisma.coupon.create({
        data:{
            couponValue,
            discountedPercentage,
        }
    })


    
    return NextResponse.json(newCoupon)
}



export async function GET(request:NextRequest) {
    const coupons = await prisma.coupon.findMany()
    if(!coupons)
        return NextResponse.json({error:"Coupons Not Found"},{status:404})
    return NextResponse.json(coupons)
}



