'use client'
import { useSession } from "next-auth/react"
import SelectNewUserRole from "./SelectNewUserRole"
import { Text } from "@chakra-ui/react"
import { User } from "@prisma/client"

const UserRole = ({user}:{user:User}) => {
    const {data:session} = useSession()
    const isSuperUser = session?.user.role=='SUPERUSER'

  return (
    <>
          {isSuperUser ? <SelectNewUserRole user={user} /> : <Text color='red'> Just Super User Can Do It</Text>}

    </>
  )
}

export default UserRole
