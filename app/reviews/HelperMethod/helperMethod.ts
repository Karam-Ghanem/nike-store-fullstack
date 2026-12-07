import prisma from "@/prisma/client"

export const getInitialReviews = async()=>{

    const reviews = await prisma.review.findMany({
        where:{
            isShowed:true,
        },
        include:{
            user:true
        }
    })
    return reviews


}