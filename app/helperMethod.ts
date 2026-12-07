import prisma from "@/prisma/client"

export const getPageSize =async (paginationOn:string)=>{
    const pagination = await prisma.pagination.findUnique({
        where:{
            paginationOn,
        }
    })
    const pageSize = pagination?.pageSize || 0
    return pageSize
}