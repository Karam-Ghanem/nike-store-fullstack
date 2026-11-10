'use client'
import MainTitle from "../puplicComponents/MainTitle"
import ReviewsGrid from "../puplicComponents/ReviewsGrid"
import { useState } from "react"
import TextReviewForm from "./TextReviewForm"


const ReviewsPage = () => {

  const [userHaveReview, setUserHaveReview] = useState(false)

  return (
    <>
    <MainTitle title="reviews"/>
      <ReviewsGrid setUserHaveReview={(userHaveReview) => setUserHaveReview(userHaveReview)} />
      <TextReviewForm userHaveReview={userHaveReview} />
    </>
  )
}

export default ReviewsPage
