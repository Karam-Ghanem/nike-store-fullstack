import { Avatar, Button, Card, Flex, SimpleGrid, Spinner } from "@chakra-ui/react"
import { User } from "@prisma/client"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useSession } from "next-auth/react"
import toast from "react-hot-toast"
import ProductGridSkeleton from "../products/ProductGridSkeleton"
import { usePathname, useSearchParams } from "next/navigation"
import { useState } from "react"
import MainTitle from "./MainTitle"

export interface Review {
    id: number,
    userId: string,
    textReview: string,
    isShowed: boolean,
    user: User
}
const ReviewsGrid = ({ setUserHaveReview }: { setUserHaveReview?: (userHaveReview: boolean) => void }) => {
    const searchParams = useSearchParams()
    const showFilter = searchParams.get('show')

    const pathName = usePathname()
    const [currentReviewId, setCurrentReviewId] = useState(0)
    

    const { data: session } = useSession()


    const removeTextReview = (async (reviewId: number) => {

        await axios.delete(`/api/review/${reviewId}`)
    })



    const queryClient = useQueryClient()

    const { mutate: RemoveTextReview, isPending: removingTextReviewIsPending } = useMutation({
        mutationFn: removeTextReview,
        onSuccess: () => {
            toast.success('Removing Text Review Successgully !')
            queryClient.invalidateQueries({ queryKey: ['review'] })
        },
        onError: () => {
            toast.error("Failed To Remove Review !")
        }
    })


    const changeReviewStatus = (async (data: { isShowed: boolean, reviewId: number }) => {

        const { reviewId, isShowed } = data
        await axios.patch(`/api/review/${reviewId}`,{isShowed})
    })



    const { mutate: ToggleReviewStatus, isPending:chaingingReviewStatusIsPending } = useMutation({
        mutationFn: changeReviewStatus,
        onSuccess: () => {
            toast.success("Review's Status Have Changed Successfully  !")
            queryClient.invalidateQueries({ queryKey: ['review'] })
        },
        onError: () => {
            toast.error("Failed To Change Review's Status !")
        }
    })


    const { data: reviews, isLoading } = useQuery<Review[]>({
        queryKey: ['review', showFilter],
        queryFn: async () => {

            const url = showFilter ? `/api/review/?show=${showFilter}` : `/api/review`

            const res = await axios.get(url)

            return res.data
        },
        retry:4
    })


    if (isLoading) return <ProductGridSkeleton skeletonCount={5} />

    if (reviews!.length<1) return <MainTitle title="no matching reviews found"/>

    // const userHaveReview = reviews?.find(review => review.user.email == session?.user?.email) ? true : false



    // if (userHaveReview) {
    //     setUserHaveReview?.(true)
    // }
    // else {
    //     setUserHaveReview?.(false)
    // }

    const isDashboardReviews = pathName.includes('dashboard')

  return (
    <>
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }} gap={10} >
              {reviews?.map((review) => (
                  <Card.Root key={review.id} maxW="sm" >
                      <Card.Body gap="2" className="bg-linear-65 from-purple-300 to-pink-300" borderRadius={10} color={'#777'}>
                          <Flex
                              justifyContent={'end'}
                          >
                              {isDashboardReviews &&
                                  <Button
                                      flex={1}
                                      marginTop={-5}
                                      borderRadius={'10px'}
                                      fontWeight={'bold'}
                                      bg={review.isShowed ? 'green' : '#7008e7'}
                                      color={'white'}
                                      _hover={{ bg: '#a800b7', color: 'white' }}
                                      size={'xs'}
                                      onClick={async() => {
                                        setCurrentReviewId(review.id)
                                        const reviewId = review.id
                                        const isShowed = review.isShowed
                                        ToggleReviewStatus({isShowed,reviewId})
                                      }}
                                  >
                                      {chaingingReviewStatusIsPending&& review.id == currentReviewId ? "Changing..." : review.isShowed ? "Hidden From Users" : "Show To Users" }
                                      {chaingingReviewStatusIsPending && review.id == currentReviewId &&<Spinner size={'md'}/>}
                                  </Button>
                              }
                              <Button
                                  display={session?.user?.email == review.user.email && !isDashboardReviews ? 'flex' : 'none'}
                                  title="Remove My Review"
                                  marginTop={-5}
                                  marginRight={-5}
                                  borderRadius={'10px'}
                                  fontWeight={'bold'}
                                  _hover={{ color: 'red', bg: 'white' }}
                                  size={'xs'}
                                  color={'white'}
                                  bg={'red'}
                                  onClick={() => {
                                      RemoveTextReview(review.id)
                                  }}
                              >
                                  {removingTextReviewIsPending ? "Removing..." : "X"}
                                  {removingTextReviewIsPending && <Spinner size={'md'} />}
                              </Button>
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
