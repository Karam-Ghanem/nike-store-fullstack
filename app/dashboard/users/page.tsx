'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import { User } from "@prisma/client"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"


import UsersTable from "./UsersTable"


const UsersPage = () => {


    const { data: users } = useQuery<User[]>({
        queryKey: ['users'],
        queryFn: async () => await axios.get('/api/users').then(res => res.data)
    })
    
    return (
        <>
            <MainTitle title="users" />
            <UsersTable users={users!}/>
        </>

    )
}
export default UsersPage

