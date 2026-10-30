import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";

interface Props{
    params:Promise<{id:string}>
}
export async function PATCH(request:NextRequest,{params}:Props) {
    const {id} =await params
    const currentId = parseInt(id)
    const body = await request.json()
    const { isArchived, archivedAt } = body

    const currentProduct = await prisma.product.findUnique({
        where:{
            id:currentId
        }
    })
    if(!currentProduct)
        return NextResponse.json({error:"Not Found !"},{status:400})

    const newProduct = await prisma.product.update({
        where:{
            id:currentId
        },
        data:{
            isArchived,
            archivedAt
        }
    })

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