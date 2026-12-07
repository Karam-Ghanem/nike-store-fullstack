import { User } from "@prisma/client"
import UsersTableOnLargeDevices from "./UsersTableOnLargeDevices"
import { useSession } from "next-auth/react"
import UsersTableOnSmallDevices from "./UsersTableOnSmallDevices"
import { Box } from "@chakra-ui/react"
import MainTitle from "@/app/puplicComponents/MainTitle"


const UsersTable = ({users}:{users:User[]}) => {

    

    if(users?.length<1) return <MainTitle title="no matching users"/>

  return (
    <>
          <Box display={{base:'none',md:'block'}} marginBottom={20}>
              <UsersTableOnLargeDevices users={users}   />
          </Box>
          <Box display={{ base: 'block',md:'none' }}>
              <UsersTableOnSmallDevices users={users}  />
          </Box>
    </>
  )
}

export default UsersTable
