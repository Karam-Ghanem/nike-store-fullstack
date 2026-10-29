import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { Category, Gender } from "@prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { z } from 'zod'

export const productStockSchema = z.object({
    sizeId: z.number().int().positive(),
    quantity: z.number().int("must be integer number ").min(0, "can not be less than 0"),
});

// 2. مخطط التحقق الخاص بـ Product
export const createProductSchema = z.object({
    name: z.string().min(1, "can not be empty").max(255, " must not exceed 255 characters").optional(),

    description: z.string().max(65535, "too long").optional(),

    price: z.number().positive("must be bigger than 0").refine((val) => Number(val.toFixed(2)) === val, { message: " must not exceed two decimal places.", }).optional(),

    image: z.string().url("Invalid ").max(255, "too long").optional().nullable(),

    gender: z.enum(Gender, {message: "Select From Gender Menu",}).optional(),

    category: z.enum(Category, { message: "Select From Category Menu"}).optional(),

    stocks: z.array(productStockSchema).min(1, "At least one size and stock must be added to the product.").optional(),

});



export async function POST(request:NextRequest) {
    const body = await request.json()
    // const validation = createProductSchema.safeParse(body)
    // if(!validation.success)
    //     return NextResponse.json({error:validation.error},{status:400})

    const newProduct = await prisma.product.create({
        data:{
            name:body.name,
            description:body.description,
            price:body.price,
            gender:body.gender,
            category:body.category,
            image:body.image,
            stocks: {
                create: body.stocks
            },
        },
        include: {
            stocks: true,
        },
    })

    return NextResponse.json(newProduct)
}



export async function GET(request:NextResponse) {
    const session =await  getServerSession(authOptions)

    const currentUser = await prisma.user.findUnique({
        where:{
            email:session?.user?.email||''
        }
    })
    const products = await prisma.product.findMany({
        where:{
            isArchived:false
        },
        include:{
            favorites:true
        }
    })
    if(!products)
        return NextResponse.json({error:"can not find "},{status:401})
    return NextResponse.json({products,userId:currentUser?.id}, { status: 200 })
}