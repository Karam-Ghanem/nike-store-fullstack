import MainTitle from "../puplicComponents/MainTitle"
import ReviewsGrid, { Review } from "../puplicComponents/ReviewsGrid"
import TextReviewForm from "./TextReviewForm"
import { getInitialReviews } from "./HelperMethod/helperMethod"


const ReviewsPage = async () => {



  const reviews = await getInitialReviews()

  if(!reviews || reviews.length<1)
    return <MainTitle title="no reviews to show"/>


  return (
    <>
      <MainTitle title="reviews"/>
      <ReviewsGrid inintialReviews={reviews as Review[]}/>
      <TextReviewForm  />
    </>
  )
}

export default ReviewsPage
