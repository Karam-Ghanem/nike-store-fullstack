import FilterByComponent from "@/app/puplicComponents/FilterByComponent"
import ReviewsGrid, { Review } from "@/app/puplicComponents/ReviewsGrid"
import { Center } from "@chakra-ui/react"
const DahsBoardReviewsPageComponent = ({ initialDashboardReviews }: { initialDashboardReviews :Review[]}) => {
  return (
    <>
          <Center marginBottom={10}>
              <FilterByComponent filterationBy="show" />
          </Center>
          <ReviewsGrid initialDashboardReviews={initialDashboardReviews}/>
    </>
  )
}

export default DahsBoardReviewsPageComponent
