'use client'
import { Avatar, Card, Flex, SimpleGrid } from "@chakra-ui/react"
import { User } from "@prisma/client"
import {  useQuery } from "@tanstack/react-query"
import axios from "axios"
import ProductGridSkeleton from "../products/ProductGridSkeleton"
import {  useSearchParams } from "next/navigation"
import MainTitle from "./MainTitle"
import RemoveTextReviewBTN from "./RemoveTextReviewBTN"
import ToggleReviewStatusBTN from "./ToggleReviewStatusBTN"

export interface Review {
    id: number,
    userId: string,
    textReview: string,
    isShowed: boolean,
    user: User
}

const ReviewsGrid = ({ inintialReviews, initialDashboardReviews }: { inintialReviews?: Review[],initialDashboardReviews? :Review[]}) => {
    const searchParams = useSearchParams()
    const showFilter = searchParams.get('show')


    const { data: reviews, isLoading } = useQuery<Review[]>({
        queryKey: ['review', showFilter, inintialReviews, initialDashboardReviews],
        queryFn: async () => {

            const url = showFilter ? `/api/review/?show=${showFilter}` : `/api/review`

            const res = await axios.get(url)

            return res.data
        },
        retry:4,
        initialData: inintialReviews ?? initialDashboardReviews
    })


    if (isLoading) return <ProductGridSkeleton skeletonCount={5} />

    if (reviews!.length<1) return <MainTitle title="no matching reviews found"/>


  return (
    <>
          <MainTitle title="reviews" />
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }} gap={10} >
              {reviews?.map((review) => (
                  <Card.Root key={review.id} maxW="sm" >
                      <Card.Body gap="2" className="bg-linear-65 from-purple-300 to-pink-300" borderRadius={10} color={'#777'}>
                          <Flex
                              justifyContent={'end'}
                          >
                              <ToggleReviewStatusBTN review={review}/>
                              <RemoveTextReviewBTN review={review}/>
                          </Flex>
                          <Avatar.Root size="lg">
                              <Avatar.Image src={review.user.image || ""} />
                              <Avatar.Fallback name="Review" />
                          </Avatar.Root>
                          <Card.Title mt="2" color={'black'}>{review.user.name}</Card.Title>
                          <Card.Description>
                              {review.textReview}
                          </Card.Description>
                      </Card.Body>
                  </Card.Root>
              ))}
          </SimpleGrid>
    </>
  )
}

export default ReviewsGrid
