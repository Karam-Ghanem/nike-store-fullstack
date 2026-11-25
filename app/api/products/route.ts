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

export const createProductSchema = z.object({
    name: z.string()
        .min(1, "Name cannot be empty")
        .max(255, "Name must not exceed 255 characters"),

    description: z.string()
        .max(65535, "Description is too long"),

    price: z.number()
        .positive("Price must be bigger than 0")
        .refine((val) => Number(val.toFixed(2)) === val, {
            message: "Price must not exceed two decimal places",
        }),

    image: z.string()
        .url("Invalid URL")
        .max(255, "Image URL is too long"),

    gender: z.enum(Gender, {
        message: "Select From Gender Menu"
    }),

    category: z.enum(Category, {
        message: "Select From Category Menu"
    }),

    stocks: z.array(productStockSchema)
        .min(1, "At least one size and stock must be added to the product."),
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



export async function GET(request: NextRequest) {

    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1', 10);
    // const pageSize = parseInt(searchParams.get('pageSize') || '10', 10);
    const pageSize = 2

    const category = searchParams.get("category");
    const validationCategory = Object.values(Category).includes(category as Category) ? category as Category : undefined;

    const gender = searchParams.get("gender");
    const validationGender = Object.values(Gender).includes(gender as Gender) ? gender as Gender : undefined;

    const search = searchParams.get('search');

    const session = await getServerSession(authOptions);

    const currentUser = await prisma.user.findUnique({
        where: {
            email: session?.user?.email || ''
        }
    });

    let products;

    if (search) {
        products = await prisma.product.findMany({
            where: {
                isArchived: false,
                ...(validationCategory && { category: validationCategory }),
                ...(validationGender && { gender: validationGender }),
                name: {
                    contains: search,
                }
            },
            take: 5,
            select: {
                id: true,
                name: true,
                price: true,
                image:true,
            }
        });
    } else {
        // 2️⃣ الحالة العادية (عرض منتجات الصفحة): نستخدم include لجلب المفضلة والسلة
        products = await prisma.product.findMany({
            where: {
                isArchived: false,
                ...(validationCategory && { category: validationCategory }),
                ...(validationGender && { gender: validationGender }),
            },
            skip:(page - 1) * pageSize,
            take:pageSize,
            include: {
                favorites: true,
                carts: true,
                discountProcess:true,
            }
        });
    }
    const whereClause = {
        isArchived: false,
        ...(validationCategory && { category: validationCategory }),
        ...(validationGender && { gender: validationGender }),
    }

    const itemCount = await prisma.product.count({
        where: whereClause
    })
    return NextResponse.json({ products, userId: currentUser?.id, itemCount}, { status: 200 });
}