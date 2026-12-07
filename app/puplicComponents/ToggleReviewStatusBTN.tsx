import { Button, Spinner } from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { usePathname } from "next/navigation"
import toast from "react-hot-toast"
import { Review } from "./ReviewsGrid"
import { useState } from "react"

const ToggleReviewStatusBTN = ({review}:{review:Review}) => {

    const pathName = usePathname()

    const isDashboardReviews = pathName.includes('dashboard')


    const changeReviewStatus = (async (data: { isShowed: boolean, reviewId: number }) => {
        const { reviewId, isShowed } = data
        await axios.patch(`/api/review/${reviewId}`, { isShowed })
    })

    const queryClient = useQueryClient()

    const { mutate: ToggleReviewStatus, isPending: chaingingReviewStatusIsPending } = useMutation({
        mutationFn: changeReviewStatus,
        onSuccess: () => {
            toast.success("Review's Status Have Changed Successfully  !")
            queryClient.invalidateQueries({ queryKey: ['review'] })
        },
        onError: () => {
            toast.error("Failed To Change Review's Status !")
        }
    })
    const [currentReviewId, setCurrentReviewId] = useState(0)

  return (
    <>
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
                  onClick={async () => {
                      setCurrentReviewId(review.id)
                      const reviewId = review.id
                      const isShowed = review.isShowed
                      ToggleReviewStatus({ isShowed, reviewId })
                  }}
              >
                  {chaingingReviewStatusIsPending && review.id == currentReviewId ? "Changing..." : review.isShowed ? "Hidden From Users" : "Show To Users"}
                  {chaingingReviewStatusIsPending && review.id == currentReviewId && <Spinner size={'md'} />}
              </Button>
          }
    </>
  )
}

export default ToggleReviewStatusBTN
