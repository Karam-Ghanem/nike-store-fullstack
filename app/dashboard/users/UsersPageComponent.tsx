'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import PublicController from "@/app/puplicComponents/PuplicController"
import { User } from "@prisma/client"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useSearchParams } from "next/navigation"
import UsersTable from "./UsersTable"
import Pagenation from "@/app/puplicComponents/Pagination"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"

const UsersPageComponent = ({ initialUsers, pageSize }: { initialUsers: User[], pageSize:number }) => {

    const searchParams = useSearchParams()
    const roleFilter = searchParams.get('role')
    const page = searchParams.get('page')||"1"

    const { data: users,isLoading:usersIsLoading } = useQuery<User[]>({
      queryKey: ['users', roleFilter, initialUsers, page],
        queryFn: async () => {
            const url = roleFilter ? `/api/users/?role=${roleFilter}&page=${page}` : `/api/users/?page=${page}`
            const res = await axios.get(url)
            return res.data
        },
        initialData: initialUsers
    })

  const { data: usersCount ,isLoading:usersCountIsLoading} = useQuery<number>({
    queryKey: ['users-count'],
    queryFn: async () => await axios.get(`/api/users/usersCount`).then(res => res.data.usersCount),
    initialData:0
  })

  if (usersIsLoading || usersCountIsLoading)
    return <TableSkeleton title="users"/>

  console.log(usersCount)

  return (
    <>
        <MainTitle title="users" />
        <PublicController firstFilterationBy="role" />
      <Pagenation itemCount={usersCount} pageSize={pageSize}/>
        <UsersTable users={users!} />
    </>
  )
}

export default UsersPageComponent
