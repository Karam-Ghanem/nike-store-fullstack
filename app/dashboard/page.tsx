import type { Metadata } from 'next'
import { getServerSession } from 'next-auth'
import authOptions from '../auth/authOptions'
import MainTitle from '../puplicComponents/MainTitle'

export const metadata: Metadata = {
  title: 'Dashboard',
}

const DashBoardPage = async () => {
  const session = await getServerSession(authOptions)
  if (!session)
    return <MainTitle title='Sign in required' />
  return (
    <>
      <MainTitle title='Dashboard' />
    </>
  )
}

export default DashBoardPage