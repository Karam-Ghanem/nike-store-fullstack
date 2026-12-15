import type { Metadata } from "next"
import { Box, Flex, SimpleGrid } from "@chakra-ui/react"
import MyProfileDataCard from "./MyProfileDataCard"
import Statistics from "./Statistics"
import MyProfilePublicTable from "./MyProfilePublicTable"
import { getServerSession } from "next-auth"
import authOptions from "../auth/authOptions"
import MainTitle from "../puplicComponents/MainTitle"

export const metadata: Metadata = {
  title: "My Profile",
}

const MyProfile = async () => {

  const session = await getServerSession(authOptions)
  if (!session)
    return <MainTitle title="Sign in required" />


  return (
    <>
      <Box display={{ base: 'none', lg: 'block' }} marginTop={-10} className="h-60 bg-linear-15 from-purple-500 to-pink-100">
      </Box>
      <Flex justifyContent={'space-between'} marginBottom={20} alignItems={'center'} flexDir={{ base: 'column', lg: 'row' }} gap={10}>
        <MyProfileDataCard />
        <Statistics />
      </Flex>
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap={{ base: 10, lg: 20 }}>
        <Box>
          <MyProfilePublicTable tableName={'myOrders'} />
        </Box>
        <Box>
          <MyProfilePublicTable tableName={'favorites'} />
        </Box>
        <Box>
          <MyProfilePublicTable tableName={'carts'} />
        </Box>
      </SimpleGrid>
    </>
  )
}

export default MyProfile