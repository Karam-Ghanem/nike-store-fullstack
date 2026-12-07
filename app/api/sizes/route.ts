import { isAdmin } from "@/app/user/helperMethod";
import prisma from "@/prisma/client";
import { Role } from "@prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import z from 'zod'
import { forbidden, notFound, unauthorized } from "../HelpedMethod/helpedMethod";
import authOptions from "@/app/auth/authOptions";


export const sizesSchema = z.object({
    value:z.string().max(2).min(2)
})



export async function POST(request:NextRequest) {
    const session = await getServerSession(authOptions)
    if(!session)
        return unauthorized()
    if(!isAdmin(session.user.role as Role))
        return forbidden()

    const body = await request.json()
    const { value } = body
    const validation = sizesSchema.safeParse(body)
    if(!validation.success)
        return NextResponse.json({error:validation.error.format()},{status:400})
    const newSize = await prisma.size.create({
        data:{
            value
        }
    })

    return NextResponse.json(newSize)
}



export async function GET() {
    const session = await getServerSession(authOptions)

    if(!session)
        return unauthorized()

    if(!isAdmin(session?.user.role as Role))
        return forbidden()

    const sizes = await prisma.size.findMany()
    if(!sizes)
        return notFound()
    return NextResponse.json(sizes)
}