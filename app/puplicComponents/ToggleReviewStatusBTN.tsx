'use client'
import { Button, HStack, Spinner } from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { usePathname } from "next/navigation"
import toast from "react-hot-toast"
import { Review } from "./ReviewsGrid"
import { useState } from "react"

const ToggleReviewStatusBTN = ({ review }: { review: Review }) => {
    const pathName = usePathname()
    const isDashboardReviews = pathName.includes('dashboard')

    const changeReviewStatus = async (data: { isShowed: boolean; reviewId: number }) => {
        const { reviewId, isShowed } = data
        await axios.patch(`/api/review/${reviewId}`, { isShowed })
    }

    const queryClient = useQueryClient()

    const { mutate: ToggleReviewStatus, isPending: chaingingReviewStatusIsPending } = useMutation({
        mutationFn: changeReviewStatus,
        onSuccess: () => {
            toast.success("Review's Status Have Changed Successfully  !")
            queryClient.invalidateQueries({ queryKey: ['review'] })
        },
        onError: () => {
            toast.error("Failed To Change Review's Status !")
        },
    })

    const [currentReviewId, setCurrentReviewId] = useState(0)

    if (!isDashboardReviews) return null

    const isThisReviewPending = chaingingReviewStatusIsPending && review.id === currentReviewId

    return (
        <Button
            type="button"
            rounded="full"
            px="3"
            fontWeight="semibold"
            size="xs"
            shadow="xs"
            disabled={isThisReviewPending}
            bg={review.isShowed ? "emerald.600" : "#6c14d0"}
            color="white"
            borderWidth="1px"
            borderColor={review.isShowed ? "emerald.500" : "purple.500"}
            transition="all 0.2s ease"
            _hover={{
                bg: review.isShowed ? "emerald.700" : "#570fb0",
                shadow: "sm",
            }}
            _active={{ transform: "scale(0.97)" }}
            onClick={() => {
                setCurrentReviewId(review.id)
                ToggleReviewStatus({ isShowed: review.isShowed, reviewId: review.id })
            }}
        >
            <HStack gap="1.5">
                {isThisReviewPending && <Spinner size="xs" />}
                <span>
                    {isThisReviewPending
                        ? "Changing..."
                        : review.isShowed
                            ? "Hidden From Users"
                            : "Show To Users"}
                </span>
            </HStack>
        </Button>
    )
}

export default ToggleReviewStatusBTN
