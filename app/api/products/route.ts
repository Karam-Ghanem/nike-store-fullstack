import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { z } from 'zod'

export const productStockSchema = z.object({
    sizeId: z.number().int().positive(),
    quantity: z.number().int("must be integer number ").min(0, "can not be less than 0"),
});

// 2. مخطط التحقق الخاص بـ Product
export const createProductSchema = z.object({
    name: z.string().min(1, "can not be empty").max(255, " must not exceed 255 characters"),

    description: z.string().max(65535, "too long").optional().nullable(),

    price: z.number().positive("must be bigger than 0").refine((val) => Number(val.toFixed(2)) === val, { message: " must not exceed two decimal places.", }),

    image: z.string().url("Invalid ").max(255, "too long").optional().nullable(),

    stocks: z.array(productStockSchema).min(1, "At least one size and stock must be added to the product."),
});
export const editProductSchema = z.object({
    name: z.string().min(1, "can not be empty").max(255, " must not exceed 255 characters").optional().nullable(),

    description: z.string().max(65535, "too long").optional().nullable(),

    price: z.number().positive("must be bigger than 0").refine((val) => Number(val.toFixed(2)) === val, { message: " must not exceed two decimal places.", }).optional().nullable(),

    image: z.string().url("Invalid ").max(255, "too long").optional().nullable(),

    stocks: z.array(productStockSchema).min(1, "At least one size and stock must be added to the product.").optional().nullable(),
});
export async function POST(request:NextRequest) {
    const body = await request.json()
    const validation = createProductSchema.safeParse(body)
    if(!validation.success)
        return NextResponse.json({error:validation.error},{status:400})

    const newProduct = await prisma.product.create({
        data:{
            name:body.name,
            description:body.description,
            price:body.price,
            image:body.image,
        },
    })

    return NextResponse.json(newProduct)
}

export async function GET(request:NextResponse) {
    const products = await prisma.product.findMany()
    if(!products)
        return NextResponse.json({error:"can not find "},{status:401})
    return NextResponse.json(products)
}