import type { Metadata } from "next"
import MainTitle from "../puplicComponents/MainTitle"
import ReviewsGrid, { Review } from "../puplicComponents/ReviewsGrid"
import TextReviewForm from "./TextReviewForm"
import { getInitialReviews } from "./HelperMethod/helperMethod"
import { Suspense } from "react"
import TableSkeleton from "../puplicComponents/TableSkeleton"

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Read customer reviews and ratings on Nike Store footwear and products, or share your own experience.",
}

const ReviewsPage = async () => {



  const reviews = await getInitialReviews()

  if (!reviews || reviews.length < 1)
    return <MainTitle title="no reviews to show" />


  return (
    <>
      <MainTitle title="reviews" />

      <Suspense fallback={<TableSkeleton title="reviews" />}>
        <ReviewsGrid inintialReviews={reviews as Review[]} />
      </Suspense>

      <TextReviewForm />
    </>
  )
}

export default ReviewsPage