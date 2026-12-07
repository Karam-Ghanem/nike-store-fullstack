import authOptions from "@/app/auth/authOptions"
import { getPageSize } from "@/app/helperMethod"
import { isAdmin } from "@/app/user/helperMethod"
import prisma from "@/prisma/client"
import { Role } from "@prisma/client"
import { getServerSession } from "next-auth"

export const getInitialUsers = async()=>{

    const session = await getServerSession(authOptions)
    if(!session)
        return []
    
    if(!isAdmin(session.user.role as Role))
        return []

    const pageSize = await getPageSize('Users')
    
    const users = await prisma.user.findMany({
        take:pageSize,
        skip:0
    })

    return users
}