import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { badRequest, conflict, forbidden, notFound, unauthorized } from "../HelpedMethod/helpedMethod";
import { isAdmin } from "@/app/user/helperMethod";
import { Role } from "@prisma/client";
import { getPageSize } from "@/app/helperMethod";
import { invalidateProductsCache } from "@/lib/cache";

export async function POST(request:NextRequest) {
    const session = await getServerSession(authOptions)
    if (!session)
        return unauthorized()

    if (!isAdmin(session.user.role as Role))
        return forbidden()

    const discountTypeParam = request.nextUrl.searchParams
    const discountType = discountTypeParam.get('discountType')

    if(!discountType)
        return badRequest()

    const body = await request.json()
    const { discountPercentage, productId, category } = body


    if(category){

        const discountProcess = await prisma.discountProcess.findUnique({
            where: {
                discountType_category: {
                    discountType,
                    category,
                }
            }
        })

        if (discountProcess)
            return conflict()

        const currentProducts = await prisma.product.findMany({
            where:{
                category
            },
 
        })


        if (!currentProducts || currentProducts.length < 1)
            return notFound()
    }

    if (productId ){

        if (!Number.isInteger(productId) || productId < 1)
            return badRequest()

        const currentProduct = await prisma.product.findUnique({
            where: {
                id: productId,
            }
        })

        if (!currentProduct)
            return notFound()

        if (currentProduct.isDiscounted)
            return conflict()
    }


    const result = await prisma.$transaction(async (prisma) => {

        let newDiscountProcess;

        if (discountType == 'singleDiscount') {
            const currentProduct = await prisma.product.findUnique({
                where: {
                    id: productId,
                }
            })

            newDiscountProcess = await prisma.discountProcess.create({
                data: {
                    discountType,
                    discountPercentage,
                    category:category ??null,
                    discountedProducts: {
                        connect: {
                            id: currentProduct!.id
                        }
                    },
                },
            })

            const {price } = currentProduct!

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
    await invalidateProductsCache();
    return NextResponse.json({ result }, { status: 200 })

}




export async function GET(request:NextRequest) {
 
    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()
    if(!isAdmin(session.user.role as Role))
        return forbidden()

    const searchParams = request.nextUrl.searchParams
    const pageParam = searchParams.get('page') || "1"
    const pageSize = await getPageSize('Return Requests')

    const discountProcesses = await prisma.discountProcess.findMany({
        include:{
            discountedProducts:true
        },
        take: pageSize,
        skip: (parseInt(pageParam) - 1) * pageSize
    })

    return NextResponse.json(discountProcesses)
}