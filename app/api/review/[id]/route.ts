import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";


export async function DELETE(request:NextRequest,{params}:{params:Promise<{id:string}>}) {
    
    const session = await getServerSession()
    const {id} = await params

    const reviewId = parseInt(id)

    const currentUser = await prisma.user.findUnique({
        where:{
            email:session?.user?.email||""
        }
    })

    const currentReview = await prisma.review.findUnique({
        where:{
            id:reviewId
        }
    })

    if(!currentReview||currentReview.userId!=currentUser?.id)
        return NextResponse.json({error:"Not Found !"},{status:404})

    await prisma.review.delete({
        where:{
            id:reviewId
        }
    })

    return NextResponse.json({})

}


export async function PATCH(request:NextRequest,{params}:{params:Promise<{id:string}>}) {
 
    const body = await request.json()
    const {id} = await params
    const reviewId  = parseInt(id)
    const currentReview = await prisma.review.findUnique({
        where:{
            id:reviewId
        }
    })
    if(!currentReview)
        return NextResponse.json({error:"Not Found !"},{status:404})

    const {isShowed} = body

    const updatedReview = await prisma.review.update({
        where:{
            id:reviewId
        },
        data:{
            isShowed:isShowed ? false : true
        }
    })
    console.log("********************************** :"+currentReview.isShowed ? "yes":"no")

    return NextResponse.json(updatedReview)
    
}