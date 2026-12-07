
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";
import { badRequest, forbidden, notFound, unauthorized } from "@/app/api/HelpedMethod/helpedMethod";
import { isAdmin } from "@/app/user/helperMethod";
import { Role } from "@prisma/client";
import { invalidateProductsCache } from "@/lib/cache";

interface Props{
    params:Promise<{id:string}>
}

export async function PATCH(request:NextRequest,{params}:Props) {
    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()
    if(!isAdmin(session.user.role as Role))
        return forbidden()

    const {id} = await params
    const currentId = parseInt(id)
    if(!Number.isInteger(currentId) || currentId<1)
        return badRequest()

    const body = await request.json()
    const { isArchived, archivedAt } = body

    const currentProduct = await prisma.product.findUnique({
        where:{
            id:currentId
        }
    })
    if(!currentProduct)
        return notFound()

    const newProduct = await prisma.product.update({
        where:{
            id:currentId
        },
        data:{
            isArchived,
            archivedAt
        }
    })

    await invalidateProductsCache()
    return NextResponse.json(newProduct)
}



















// export async function DELETE(request: NextRequest, { params }: Props) {
//     const { id } = await params
//     const currentId = parseInt(id)

//     const currentProduct = await prisma.product.findUnique({
//         where: {
//             id: currentId
//         }
//     })
//     if (!currentProduct)
//         return NextResponse.json({ error: "Not Found !" }, { status: 400 })

//     await prisma.product.delete({
//         where: {
//             id: currentId
//         },

//     })

//     return NextResponse.json({})
// }