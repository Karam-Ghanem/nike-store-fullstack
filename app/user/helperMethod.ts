import { Role } from "@prisma/client";

export const  isAdmin = (userRole:Role|undefined)=>{
    if (userRole == 'ADMIN' || userRole == 'SUPERUSER') return true
    return false
}