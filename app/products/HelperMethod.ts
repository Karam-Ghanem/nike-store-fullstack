import { getServerSession } from "next-auth";
import authOptions from "../auth/authOptions";
import prisma from "@/prisma/client";


export const getInitialProducts = async()=>{
    const session = await getServerSession(authOptions)
    const pagination = await prisma.pagination.findUnique({
        where:{
            paginationOn:"Products",
        }
    })

    const pageSize = pagination?.pageSize || 0

    const where = {
        isArchived: false,
    };

    const products = await prisma.product.findMany({
        where,
        skip: 0,
        take: pageSize,
        orderBy: { createdAt: "desc" },
        include: {
            discountProcess: true,
            ...(session&&session.user.id && {
                favorites: { where: { userId: session.user.id } },
                carts: { where: { userId: session.user.id } },
            }),
        },
    })

    return products
}