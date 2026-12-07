import { getServerSession } from "next-auth"
import ArchivePageComponent from "./ArchivePageComponent"
import { getInitialArchive } from "./HelperMethod/helperMethod"
import { isAdmin } from "@/app/user/helperMethod"
import { Role } from "@prisma/client"
import MainTitle from "@/app/puplicComponents/MainTitle"
import authOptions from "@/app/auth/authOptions"
import { getPageSize } from "@/app/helperMethod"


const ArchivePage = async() => {

    const session = await getServerSession(authOptions)
    if(!session)
      return <MainTitle title="Sign in required"/>

    if(!isAdmin(session.user.role as Role)) return <MainTitle title="un authorized"/>

    const archive = await getInitialArchive()
    
    const pageSize = await getPageSize('Archive')
    

    if(!archive || archive.length<1)
      return <MainTitle title="no archive to show"/>


  return (
      <>
      <ArchivePageComponent pageSize={pageSize} initialArchive={archive}/>
      </>
  )
}

export default ArchivePage
