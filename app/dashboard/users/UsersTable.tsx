import { User } from "@prisma/client"
import UsersTableOnLargeDevices from "./UsersTableOnLargeDevices"
import { useSession } from "next-auth/react"
import UsersTableOnSmallDevices from "./UsersTableOnSmallDevices"
import { Box } from "@chakra-ui/react"
import MainTitle from "@/app/puplicComponents/MainTitle"


const UsersTable = ({users}:{users:User[]}) => {

    const { data: session } = useSession()
    
  const isSuperUser = users?.find(user => user.email == session?.user?.email)?.role == "SUPERUSER" 

    if(users?.length<1) return <MainTitle title="no matching users"/>

  return (
    <>
          <Box display={{base:'none',md:'block'}} marginBottom={20}>
              <UsersTableOnLargeDevices users={users} isSuperUser={isSuperUser} />
          </Box>
          <Box display={{ base: 'block',md:'none' }}>
              <UsersTableOnSmallDevices users={users} isSuperUser={isSuperUser} />
          </Box>
    </>
  )
}

export default UsersTable
