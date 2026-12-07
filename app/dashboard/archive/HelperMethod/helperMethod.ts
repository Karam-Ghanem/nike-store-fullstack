import authOptions from "@/app/auth/authOptions"
import { getPageSize } from "@/app/helperMethod"
import { isAdmin } from "@/app/user/helperMethod"
import prisma from "@/prisma/client"
import { Role } from "@prisma/client"
import { getServerSession } from "next-auth"

export const getInitialArchive = async()=>{
    const session = await getServerSession(authOptions)
    if(!session)
        return []
    if(!isAdmin(session.user.role as Role))
        return []
    
    const pageSize = await getPageSize('Archive')
    const archive = await prisma.product.findMany({
        where:{
            isArchived:true
        },
        take: pageSize,
        skip:0
    })
    return archive
}