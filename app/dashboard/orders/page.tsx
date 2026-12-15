import type { Metadata } from "next"
import { OrderInterface } from "@/app/myProfile/myOrders/page"
import DashboardOrdersPageComponent from "./DashboardOrdersPageComponent"
import { getInitialDashboardOrders } from "./HelperMethod/helperMethod"
import { getServerSession } from "next-auth"
import authOptions from "@/app/auth/authOptions"
import { isAdmin } from "@/app/user/helperMethod"
import { Role } from "@prisma/client"
import MainTitle from "@/app/puplicComponents/MainTitle"
import { getPageSize } from "@/app/helperMethod"
import { Suspense } from "react"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"

export const metadata: Metadata = {
  title: "Orders",
}

const OrdersDashboardPage = async () => {
  const session = await getServerSession(authOptions)

  if (!session)
    return <MainTitle title="Sign in required" />

  if (!isAdmin(session.user.role as Role))
    return <MainTitle title="un authorized" />

  const dashboardOrders = await getInitialDashboardOrders()

  const pageSize = await getPageSize('Dashboard Orders')


  if (!dashboardOrders || dashboardOrders.length < 1)
    return <MainTitle title="no orders to show" />

  return (
    <>
      <Suspense fallback={<TableSkeleton title="orders" />}>
        <DashboardOrdersPageComponent pageSize={pageSize} initialDasboardOrders={dashboardOrders as OrderInterface[]} />
      </Suspense>
    </>
  )
}

export default OrdersDashboardPage