import type { Metadata } from "next"
import MainTitle from "@/app/puplicComponents/MainTitle"
import DahsBoardReviewsPageComponent from "./DahsBoardReviewsPageComponent"
import { getInitialDashboardReviews } from "./HelperMethod/helperMethod"
import { Review } from "@/app/puplicComponents/ReviewsGrid"
import { getServerSession } from "next-auth"
import authOptions from "@/app/auth/authOptions"
import { isAdmin } from "@/app/user/helperMethod"
import { Role } from "@prisma/client"

export const metadata: Metadata = {
  title: "Reviews",
}

const DahsBoardReviewsPage = async () => {

  const session = await getServerSession(authOptions)
  if (!session)
    return <MainTitle title="Sign in required" />

  if (!isAdmin(session.user.role as Role))
    return <MainTitle title="un authorized" />

  const dashboardReviews = await getInitialDashboardReviews()
  if (!dashboardReviews || dashboardReviews.length < 1)
    return <MainTitle title="no reviews to show" />


  return (
    <>
      <MainTitle title="all reviews" />
      <DahsBoardReviewsPageComponent initialDashboardReviews={dashboardReviews as Review[]} />

    </>
  )
}

export default DahsBoardReviewsPage