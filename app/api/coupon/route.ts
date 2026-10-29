import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import {z} from 'zod'


export const couponSchema = z.object({
    couponValue:z.string().min(3).max(40)
})

export async function POST(request:NextRequest) {
    const body = await request.json()

    const validation = couponSchema.safeParse(body)
    if(!validation.success)
        return NextResponse.json({error:validation.error.format()},{status:400})

    const {couponValue} = body

    const newCoupon = await prisma.coupon.create({
        data:{
            couponValue
        }
    })

    if(!newCoupon)
        return NextResponse.json({error:"Not Found"},{status:404})
    
    return NextResponse.json({})
}



export async function GET(request:NextRequest) {
    const coupons = await prisma.coupon.findMany()
    if(!coupons)
        return NextResponse.json({error:"Coupons Not Found"},{status:404})
    return NextResponse.json(coupons)
}



