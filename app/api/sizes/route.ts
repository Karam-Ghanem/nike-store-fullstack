import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import z from 'zod'
const sizesSchema = z.object({
    value:z.string().max(2).min(2)
})

export async function POST(request:NextRequest) {
    const body = await request.json()
    const validation = sizesSchema.safeParse(body)
    if(!validation.success)
        return NextResponse.json({error:validation.error.format()},{status:400})
    const newSize = await prisma.size.create({
        data:{
            value:body.value
        }
    })
    if(!newSize)
        return NextResponse.json({error:"Not Found !"},{status:404})

    return NextResponse.json(newSize)
}

export async function GET(request:NextRequest) {
    const sizes = await prisma.size.findMany()
    if(!sizes)
        return NextResponse.json({error:"Not Found !"},{status:404})
    return NextResponse.json(sizes)
}