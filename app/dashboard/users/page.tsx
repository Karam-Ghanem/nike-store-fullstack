import type { Metadata } from "next"
import { getServerSession } from "next-auth"
import { getInitialUsers } from "./HelperMethod/helperMethod"
import UsersPageComponent from "./UsersPageComponent"
import authOptions from "@/app/auth/authOptions"
import { isAdmin } from "@/app/user/helperMethod"
import { Role, User } from "@prisma/client"
import MainTitle from "@/app/puplicComponents/MainTitle"
import { getPageSize } from "@/app/helperMethod"
import { Suspense } from "react"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"

export const metadata: Metadata = {
    title: "Users",
}

const UsersPage = async () => {

    const session = await getServerSession(authOptions)
    if (!session)
        return <MainTitle title="Sign in required" />

    if (!isAdmin(session.user.role as Role))
        return <MainTitle title="un authorized" />

    const users = await getInitialUsers()

    const pageSize = await getPageSize('Users')

    if (!users || users.length < 1)
        return <MainTitle title="no users to show" />

    return (
        <>
            <Suspense fallback={<TableSkeleton title="users" />}>
                <UsersPageComponent pageSize={pageSize} initialUsers={users as User[]} />
            </Suspense>

        </>
    )
}
export default UsersPage