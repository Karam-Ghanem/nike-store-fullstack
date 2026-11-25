import prisma from "@/prisma/client";
import { Category } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";


export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const currentId = parseInt(id, 10);

        if (Number.isNaN(currentId)) {
            return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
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
            return NextResponse.json({ error: "Not Found" }, { status: 404 });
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
            } else if (discountType === "category") {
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
            return NextResponse.json(
                { error: "Category is null" },
                { status: 400 }
            );
        }

        return NextResponse.json(txResult.deleted, { status: 200 });
    } catch (error) {
        console.error("DELETE /api/discounts/[id] error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}