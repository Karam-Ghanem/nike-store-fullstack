'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import { User } from "@prisma/client"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"


import UsersTable from "./UsersTable"
import PublicController from "@/app/puplicComponents/PuplicController"
import { useSearchParams } from "next/navigation"


const UsersPage = () => {

    const searchParams = useSearchParams()
    const roleFilter = searchParams.get('role')

    const { data: users } = useQuery<User[]>({
        queryKey: ['users', roleFilter],
        queryFn: async () =>{

            const url = roleFilter ? `/api/users/?role=${roleFilter}` : `/api/users`

            const res = await axios.get(url)
            
            return res.data

            }
    })
    
    return (
        <>
            <MainTitle title="users" />
            <PublicController firstFilterationBy="role"/>
            <UsersTable users={users!}/>
        </>

    )
}
export default UsersPage

