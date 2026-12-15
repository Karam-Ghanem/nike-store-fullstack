import type { Metadata } from "next"
import authOptions from "@/app/auth/authOptions"
import MainTitle from "@/app/puplicComponents/MainTitle"
import { isAdmin } from "@/app/user/helperMethod"
import { Role } from "@prisma/client"
import { getServerSession } from "next-auth"
import { getInitialPaginations } from "./HelperMethod/helperMethod"
import PaginationRulesPageComponent from "./PaginationRulesPageComponent"

export const metadata: Metadata = {
  title: "Pagination Rules",
}

const PaginationRulesPage = async () => {
  const session = await getServerSession(authOptions)
  if (!session)
    return <MainTitle title="sign in required" />

  if (!isAdmin(session.user.role as Role))
    return <MainTitle title="un authorized" />

  const Paginations = await getInitialPaginations()

  if (!Paginations || Paginations.length < 1)
    return <MainTitle title="np pagination rules to show " />

  return (
    <>
      <MainTitle title="Pagination Rules" />
      <PaginationRulesPageComponent initialPaginationsRules={Paginations} />
    </>
  )
}

export default PaginationRulesPage