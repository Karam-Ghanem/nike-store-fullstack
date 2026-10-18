import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { couponSchema } from "../route";

interface Props{
    params:Promise<{id:string}>
}


export async function DELETE(request:NextRequest,{params}:Props){
    const {id} = await params
    const currentId = parseInt(id)
    const currentCoupon = await prisma.coupon.findUnique({
        where:{
            id:currentId
        }
    })
    const validation = couponSchema.safeParse({ currentCoupon })
    if(!validation.success)
        return NextResponse.json({error:validation.error.format()},{status:400})

    if(!currentCoupon)
        return NextResponse.json({error:"NotFound"},{status:404})

    await prisma.coupon.delete({
        where:{
            id:currentId
        }
    })
    return NextResponse.json({})
}


export async function PATCH(request: NextRequest, { params }: Props) {
    const body = await request.json()
    const { id } = await params
    const currentId = parseInt(id)
    const currentCoupon = await prisma.coupon.findUnique({
        where: {
            id: currentId
        }
    })
    // const validation = couponSchema.safeParse(body)
    // if (!validation.success)
    //     return NextResponse.json({ error: validation.error.format() }, { status: 400 })

    if (!currentCoupon)
        return NextResponse.json({ error: "NotFound" }, { status: 404 })


    const {editedCoupon} = body
    const updatedCouponValue = await prisma.coupon.update({
        where: {
            id: currentId
        },
        data:{
            couponValue: editedCoupon
        }
    })
    return NextResponse.json(updatedCouponValue)
}