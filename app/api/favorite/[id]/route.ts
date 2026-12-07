import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { badRequest, notFound, unauthorized } from "../../HelpedMethod/helpedMethod";


interface Props{
    params:Promise<{id:string}>
}


export async function DELETE(request: NextRequest, { params }: Props) {

    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()


    const { id } = await params

    const currentId = Number(id)

    if(!Number.isInteger(currentId) || currentId<1)
        return badRequest()


    const currentFavoriteProduct = await prisma.favorite.findUnique({
        where: {
            id: currentId,
            userId:session.user.id
        }
    })

    if (!currentFavoriteProduct)
        return notFound()

    await prisma.favorite.delete({
        where: {
            id: currentId
        }
    })

    return NextResponse.json({})
}