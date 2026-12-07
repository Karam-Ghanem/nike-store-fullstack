'use client'
import { Button, Spinner } from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useSession } from "next-auth/react"
import toast from "react-hot-toast"
import { Review } from "./ReviewsGrid"
import { usePathname } from "next/navigation"

const RemoveTextReviewBTN = ({review}:{review:Review}) => {

    const {data:session} = useSession()
    const pathName = usePathname()
    


    const removeTextReview = (async (reviewId: number) => {

        await axios.delete(`/api/review/${reviewId}`)
    })

    const queryClient = useQueryClient()


    const { mutate: RemoveTextReview, isPending: removingTextReviewIsPending } = useMutation({
        mutationFn: removeTextReview,
        onSuccess: () => {
            toast.success('Removing Text Review Successgully !')
            queryClient.invalidateQueries({ queryKey: ['review'] })
            queryClient.invalidateQueries({ queryKey: ['user'] })

        },
        onError: () => {
            toast.error("Failed To Remove Review !")
        }
    })
    const isDashboardReviews = pathName.includes('dashboard')

  return (
    <>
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
    </>
  )
}

export default RemoveTextReviewBTN
