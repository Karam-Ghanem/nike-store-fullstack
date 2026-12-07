import authOptions from "@/app/auth/authOptions"
import { isAdmin } from "@/app/user/helperMethod"
import prisma from "@/prisma/client"
import { Role } from "@prisma/client"
import { getServerSession } from "next-auth"

export const getInitialPaginations = async() => {
    const session = await getServerSession(authOptions)
    if(!session)
        return []
    if(!isAdmin(session.user.role as Role))
        return []
    const paginations = await prisma.pagination.findMany()
    return paginations
}