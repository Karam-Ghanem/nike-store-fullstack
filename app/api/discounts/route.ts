import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request:NextRequest) {
    const body = await request.json()
    const { discountType, discountPercentage,productId,category } = body



    if(category){
        const currentProducts = await prisma.product.findMany({
            where: {
                category
            }
        })
        if (category && !currentProducts || currentProducts.length < 1)
            return NextResponse.json({ error: 'Can Not Do' }, { status: 400 })

    }

    if(productId){
        const currentProduct = await prisma.product.findUnique({
            where: {
                id: productId
            }
        })
        if (currentProduct?.isDiscounted)
            return NextResponse.json({ error: 'Can Not Do' }, { status: 400 })

    }


    const result = await prisma.$transaction(async (prisma) => {

        let newDiscountProcess;
        if (discountType == 'singleDiscount') {

            const currentProduct = await prisma.product.findUnique({
                where: {
                    id: productId,
                    isDiscounted:false,
                }
            })

            if (!currentProduct)
                return NextResponse.json({ error: "Not Found" }, { status: 404 })


            newDiscountProcess = await prisma.discountProcess.create({
                data: {
                    discountType,
                    discountPercentage,
                    category:category ??null,
                    discountedProducts: {
                        connect: {
                            id: currentProduct.id
                        }
                    },
                },
            })



            const { price } = currentProduct

             await prisma.product.update({
                where: {
                    id: productId,
                     isDiscounted: false

                },
                data: {
                    isDiscounted: true,
                    oldPrice: price,
                    price: price - (price * (discountPercentage/100))
                }
            })
        }

        else if (discountType=='category') {

            const currentProducts = await prisma.product.findMany({
                where: {
                    category,
                    isDiscounted:false
                }
            })
            if (!currentProducts || currentProducts.length<1)
                return NextResponse.json({ error: "Not Found" }, { status: 404 })



            newDiscountProcess = await prisma.discountProcess.create({
                data: {
                    discountType,
                    discountPercentage,
                    category:category??null,
                    discountedProducts: {
                        connect: currentProducts.map((currentProduct) => ({
                            id: currentProduct.id,
                        })),
                    },
                },
            })

            for (const currentProduct of currentProducts) {
                const { price, id } = currentProduct
                 await prisma.product.update({
                    where: {
                        id,
                        category,
                        // isDiscounted:false
                    },
                    data: {
                        isDiscounted: true,
                        oldPrice: price,
                        price: price - (price * (discountPercentage/100))
                    }
                })
            }


        }
        return newDiscountProcess
    }
)
    return NextResponse.json({ result }, { status: 200 })

}

export async function GET(request:NextRequest) {
 
    const discountProcesses = await prisma.discountProcess.findMany({
        include:{
            discountedProducts:true
        }
    })

    return NextResponse.json(discountProcesses)
}