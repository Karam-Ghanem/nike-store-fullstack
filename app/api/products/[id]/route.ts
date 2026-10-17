import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { createProductSchema } from "../route";

interface Props{
    params:Promise<{id:string}>
}

export async function DELETE(request:NextRequest,{params}:Props) {
    const {id} = await params
    const currentId = parseInt(id)
    const currentProduct = await prisma.product.findUnique({
        where:{
            id:currentId
        }
    })
    if(!currentProduct)
        return NextResponse.json({error:'not found !'},{status:404})
    await prisma.product.delete({
        where:{
            id:currentId
        }
    })
   return NextResponse.json({})
}







export async function PATCH(
    request: NextRequest,
    { params }: Props
) {
    const { id } = await params;
    const currentId = parseInt(id);
    const body = await request.json();
    

    const validation = createProductSchema.safeParse(body);

    if (!validation.success) {
        return NextResponse.json(
            { error: validation.error.format() },
            { status: 400 }
        );
    }

    const data = validation.data;

    const currentProduct = await prisma.product.findUnique({
        where: { id: currentId }
    });

    if (!currentProduct) {
        return NextResponse.json(
            { error: "Not Found!" },
            { status: 404 }
        );
    }

    const {isArchived,archivedAt} = body
    let updatedProduct
    if(isArchived) 
        updatedProduct = await prisma.product.update({
    where:{id:currentId},
    data:{
        isArchived,
        archivedAt

    }
    })
    else{
        updatedProduct = await prisma.product.update({
            where: { id: currentId },
            data: {
                isArchived:body.isArchived,
                name: data.name,
                description: data.description,
                price: data.price,
                image: data.image ?? undefined,
                category: data.category,
                gender: data.gender,
                stocks: {
                    deleteMany: {},
                    create: (data.stocks ?? []).map((stock) => ({
                        quantity: stock.quantity,
                        size: {
                            connect: {
                                id: stock.sizeId,
                            }
                        }
                    }))
                }
            },
            include: {
                stocks: true
            }
        });
    }


    return NextResponse.json(updatedProduct);
}