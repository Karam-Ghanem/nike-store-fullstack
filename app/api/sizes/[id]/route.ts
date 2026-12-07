import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { sizesSchema } from "../route";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";
import { isAdmin } from "@/app/user/helperMethod";
import { Role } from "@prisma/client";
import { badRequest, forbidden, notFound, unauthorized } from "../../HelpedMethod/helpedMethod";

interface Props{
    params:Promise<{id:string}>
}
export async function DELETE(request:NextRequest,{params}:Props) {
    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()
    if(session&&!isAdmin(session.user.role as Role))
        return forbidden()

    const {id} = await params
    const currentId = Number(id)
    if(!Number.isInteger(currentId) || currentId<1)
        return badRequest()

    const currentSize = await prisma.size.findUnique({
        where:{
            id:currentId
        }
    })
    if(!currentSize)
        return NextResponse.json({error:"Not Found"},{status:404})
    await prisma.size.delete({
        where:{
            id:currentId
        }
    })
    return NextResponse.json({})
}






export async function PATCH(request: NextRequest, { params }: Props) {
    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()
    if(!isAdmin(session.user.role as Role))
        return forbidden()

    const body = await request.json()
    const { id } = await params
    const currentId = parseInt(id)

    if (!Number.isInteger(currentId) || currentId < 1)
        return badRequest()

    const currentSize = await prisma.size.findUnique({
        where: {
            id: currentId
        }
    })
    if (!currentSize)
        return notFound()

    const validation = sizesSchema.safeParse(body)
    if (!validation.success)
        return NextResponse.json({ error: validation.error.format() }, { status: 400 })



    const { value } = body
    const updatedSizeValue = await prisma.size.update({
        where: {
            id: currentId
        },
        data: {
            value
        }
    })
    return NextResponse.json(updatedSizeValue)
}