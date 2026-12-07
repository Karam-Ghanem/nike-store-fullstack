import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { Category, Role } from "@prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { badRequest, forbidden, notFound, unauthorized } from "../../HelpedMethod/helpedMethod";
import { isAdmin } from "@/app/user/helperMethod";


export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await getServerSession(authOptions)

    if(!session)
        return unauthorized()

    if(!isAdmin(session.user.role as Role))
        return forbidden()


        const { id } = await params;
        const currentId = parseInt(id, 10);

        if (Number.isNaN(currentId)) {
            return badRequest()
        }

        const currentDiscountProcess = await prisma.discountProcess.findUnique({
            where: {
                id: currentId,
            },
            include: {
                discountedProducts: true,
            },
        });

        if (!currentDiscountProcess) {
            return notFound()
        }

        const discountType = currentDiscountProcess.discountType;

        const txResult = await prisma.$transaction(async (tx) => {
            if (discountType === "singleDiscount") {
                const targetProduct = currentDiscountProcess.discountedProducts[0];

                if (targetProduct) {
                    await tx.product.update({
                        where: { id: targetProduct.id },
                        data: {
                            isDiscounted: false,
                            price:
                                targetProduct.oldPrice && targetProduct.oldPrice > 0
                                    ? targetProduct.oldPrice
                                    : targetProduct.price,
                            oldPrice: 0,
                            discountProcessId: null,
                        },
                    });
                }
            }
             else if (discountType === "category") {
                const category = currentDiscountProcess.category;

                if (!category) {
                    return { missingCategory: true as const };
                }

                const targetProducts = await tx.product.findMany({
                    where: {
                        category: category as Category,
                        isDiscounted: true,
                    },
                });

                for (const prod of targetProducts) {
                    await tx.product.update({
                        where: { id: prod.id },
                        data: {
                            isDiscounted: false,
                            price:
                                prod.oldPrice && prod.oldPrice > 0 ? prod.oldPrice : prod.price,
                            oldPrice: 0,
                            discountProcessId: null,
                        },
                    });
                }
            }

            const deleted = await tx.discountProcess.delete({
                where: { id: currentId },
            });

            return { missingCategory: false as const, deleted };
        });

        if (txResult.missingCategory) {
            return badRequest()
        }

        return NextResponse.json(txResult.deleted, { status: 200 });
        
}