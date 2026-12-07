import authOptions from "@/app/auth/authOptions";
import { getServerSession } from "next-auth";
import { unauthorized } from "../../HelpedMethod/helpedMethod";
import prisma from "@/prisma/client";
import { NextResponse } from "next/server";

export async function GET() {
    const session = await getServerSession(authOptions)

    if(!session)
        return unauthorized()

    const productsCartCount = await prisma.cart.count({
        where:{
            userId:session.user.id
        }
    })

    return NextResponse.json({productsCartCount},{status:200})
}