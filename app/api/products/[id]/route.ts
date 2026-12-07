import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import {  editProductSchema } from "../route";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";
import { invalidateProductsCache } from "@/lib/cache";

interface Props{
    params:Promise<{id:string}>
}

export async function DELETE(request:NextRequest,{params}:Props) {
    const { id } = await params
    const currentProductId = Number(id)

    if (!Number.isInteger(currentProductId) || currentProductId <= 0) {
        return NextResponse.json({ error: "Invalid product id" }, { status: 400 })
    }

    const session  = await getServerSession(authOptions)
    const currentUser = session?.user?.email ? await prisma.user.findUnique({where:{email:session.user.email}}) : null
    const ADMIN = currentUser?.role==='ADMIN' || currentUser?.role=='SUPERUSER'

    if(!ADMIN){
        return NextResponse.json({error:'Forbidden'},{status:403})
    }

    const currentProduct = await prisma.product.findUnique({
        where:{
            id:currentProductId,
        },
        select:{
            id:true
        }
    })
    if(!currentProduct)
        return NextResponse.json({error:'not found !'},{status:404})
    
    await prisma.product.delete({
        where:{
            id:currentProductId
        }
    })
   return NextResponse.json({})
}







export async function PATCH(
    request: NextRequest,
    { params }: Props
) {
    const session = await getServerSession(authOptions);
    const { id } = await params;
    const currentId = Number(id);

    if (!Number.isInteger(currentId) || currentId < 1) {
        return NextResponse.json({ error: "Invalid Product Id" }, { status: 400 });
    }

    const currentUser = session?.user?.email
        ? await prisma.user.findUnique({
            where: {
                email: session.user.email,
            },
            select: {
                id: true,
                role: true,
            },
        })
        : null;

    if (!currentUser) {
        return NextResponse.json({ error: "UnAuthorized" }, { status: 401 });
    }

    const ADMIN = currentUser.role == "ADMIN" || currentUser.role == "SUPERUSER";
    if (!ADMIN) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const validation = editProductSchema.safeParse(body);
    if (!validation.success) {
        return NextResponse.json(
            { error: validation.error.format() },
            { status: 400 }
        );
    }

    const currentProduct = await prisma.product.findUnique({
        where: { id: currentId },
        select: { id: true },
    });

    if (!currentProduct) {
        return NextResponse.json(
            { error: "Not Found!" },
            { status: 404 }
        );
    }

    const { name, description, price, image, category, gender, stocks } = validation.data;
    const rawBody = body as { isArchived?: unknown };

    try {
        const updatedProduct = await prisma.$transaction(async (tx) => {
            if (stocks) {
                const incomingSizeIds = stocks.map((s) => s.sizeId);

                await tx.productstock.deleteMany({
                    where: {
                        productId: currentId,
                        sizeId: { notIn: incomingSizeIds },
                    },
                });

                for (const stock of stocks) {
                    const existingStock = await tx.productstock.findFirst({
                        where: {
                            productId: currentId,
                            sizeId: stock.sizeId,
                        },
                        select: { id: true },
                    });

                    if (existingStock) {
                        await tx.productstock.update({
                            where: { id: existingStock.id },
                            data: { quantity: stock.quantity },
                        });
                    } else {
                        await tx.productstock.create({
                            data: {
                                productId: currentId,
                                sizeId: stock.sizeId,
                                quantity: stock.quantity,
                            },
                        });
                    }
                }
            }

            return tx.product.update({
                where: { id: currentId },
                data: {
                    ...(typeof rawBody.isArchived === "boolean"
                        ? { isArchived: rawBody.isArchived }
                        : {}),
                    name,
                    description,
                    price,
                    image: image ?? undefined,
                    category,
                    gender,
                },
                include: {
                    stocks: true,
                },
            });
        });

        await invalidateProductsCache();

        return NextResponse.json(updatedProduct);
    } catch (error: unknown) {
        const prismaError = error as { code?: string };

        if (prismaError?.code === "P2003") {
            return NextResponse.json(
                { error: "Cannot remove stock linked to existing orders or references" },
                { status: 409 }
            );
        }

        console.error("PATCH /api/products/[id] error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const currentProductId = parseInt(id, 10)

    if (!Number.isInteger(currentProductId) || currentProductId <= 0) {
        return NextResponse.json({ error: "Invalid product id" }, { status: 400 })
    }

    const session = await getServerSession(authOptions)

    const currentUser = session?.user?.email
        ? await prisma.user.findUnique({
            where: { email: session.user.email },
            select: { id: true, role: true },
        })
        : null

    const isAdmin =
        currentUser?.role === "ADMIN" || currentUser?.role === "SUPERUSER"

    const currentProduct = await prisma.product.findFirst({
        where: {
            id: currentProductId,
            ...(!isAdmin && { isArchived: false }),
        },
        include: {
            stocks: {
                include: {
                    size: true,
                },
            },
            ...(currentUser && {
                carts: {
                    where: { userId: currentUser.id },
                    include: {
                        productStock: true,
                    },
                },
            }),
        },
    })

    if (!currentProduct) {
        return NextResponse.json({ error: "Not Found" }, { status: 404 })
    }

    return NextResponse.json(currentProduct)
}