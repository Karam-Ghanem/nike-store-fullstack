import { Box } from '@chakra-ui/react'
import { getServerSession } from 'next-auth'
import authOptions from '../auth/authOptions'
import MainTitle from '../puplicComponents/MainTitle'

const DashBoardPage = async() => {
  const session = await getServerSession(authOptions)
  if(!session)
    return <MainTitle title='Sign in required'/>
  return (
    <>
    <Box>Dashboard</Box>
    </>
  )
}

export default DashBoardPage
