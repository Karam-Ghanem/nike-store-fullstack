import type { Metadata } from "next"
import { getServerSession } from "next-auth"
import ArchivePageComponent from "./ArchivePageComponent"
import { getInitialArchive } from "./HelperMethod/helperMethod"
import { isAdmin } from "@/app/user/helperMethod"
import { Role } from "@prisma/client"
import MainTitle from "@/app/puplicComponents/MainTitle"
import authOptions from "@/app/auth/authOptions"
import { getPageSize } from "@/app/helperMethod"
import { Suspense } from "react"
import PagenationInner from "@/app/puplicComponents/Pagination"
import prisma from "@/prisma/client"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"

export const metadata: Metadata = {
  title: "Archive",
}

const ArchivePage = async () => {

  const session = await getServerSession(authOptions)
  if (!session)
    return <MainTitle title="Sign in required" />

  if (!isAdmin(session.user.role as Role)) return <MainTitle title="un authorized" />

  const archive = await getInitialArchive()

  const pageSize = await getPageSize('Archive')
  const archiveCount = await prisma.product.count({
    where: {
      isArchived: true
    }
  })


  if (!archive || archive.length < 1)
    return <MainTitle title="no archive to show" />


  return (
    <>
      <MainTitle title="archive" />
      <PagenationInner itemCount={archiveCount} pageSize={pageSize} />
      <Suspense fallback={<TableSkeleton title="archive" />}>
        <ArchivePageComponent pageSize={pageSize} initialArchive={archive} />
      </Suspense>
    </>
  )
}

export default ArchivePage