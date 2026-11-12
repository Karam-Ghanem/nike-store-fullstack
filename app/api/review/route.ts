
import prisma from '@/prisma/client'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'
import z from 'zod'

export const reviewSchema = z.object({
    textReview: z.string().min(10).max(1000)
})

export async function POST(request: NextRequest) {
    const session = await getServerSession()
    const body = await request.json()
    const validation = reviewSchema.safeParse(body)
    if (!validation.success)
        return NextResponse.json({ error: validation.error.format }, { status: 400 })

    const { textReview } = validation.data

    const currentUser = await prisma.user.findUnique({
        where: {
            email: session?.user?.email || ""
        }
    })

    const currentReview = await prisma.review.findUnique({
        where: {
            userId: currentUser?.id
        }
    })

    if (currentReview)
        return NextResponse.json({ error: "User Have Review" }, { status: 401 })

    const userId = currentUser?.id

    const newTextReview = await prisma.review.create({
        data: {
            textReview,
            userId,
        }
    })

    return NextResponse.json({ newTextReview })
}



export async function GET(request: NextRequest) {

    const searchParams = request.nextUrl.searchParams;
    const show = searchParams.get('show')

    const validationShow = (show === "showen" || show === "hidden") ? show : undefined
    const session = await getServerSession()

    const currentUser = await prisma.user.findUnique({
        where: {
            email: session?.user?.email || ""
        }
    })

    let reviews;
    if (currentUser?.role === "ADMIN" || currentUser?.role === "SUPERUSER")
            reviews = await prisma.review.findMany({
            include: {
                user: true
            },
            where:{
                ...(validationShow && { isShowed: validationShow=="showen" ? true : false})
            }
        })
    else if (currentUser?.role == "USER")
        reviews = await prisma.review.findMany({
            where: {
                isShowed: true,
            },
            include: {
                user: true
            }
        })


    return NextResponse.json(reviews)
}