'use client'
import { Button, HStack, Spinner } from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useSession } from "next-auth/react"
import toast from "react-hot-toast"
import { Review } from "./ReviewsGrid"
import { usePathname } from "next/navigation"

const RemoveTextReviewBTN = ({ review }: { review: Review }) => {
    const { data: session } = useSession()
    const pathName = usePathname()

    const removeTextReview = async (reviewId: number) => {
        await axios.delete(`/api/review/${reviewId}`)
    }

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
        },
    })

    const isDashboardReviews = pathName.includes('dashboard')
    const canRemove = session?.user?.email === review.user.email && !isDashboardReviews

    if (!canRemove) return null

    return (
        <Button
            type="button"
            title="Remove My Review"
            aria-label="Remove My Review"
            size="xs"
            rounded="full"
            px="2.5"
            fontWeight="semibold"
            bg="white/85"
            color="red.600"
            borderWidth="1px"
            borderColor="red.200"
            shadow="xs"
            disabled={removingTextReviewIsPending}
            transition="all 0.2s ease"
            _hover={{
                bg: "red.600",
                color: "white",
                borderColor: "red.600",
            }}
            _active={{ transform: "scale(0.96)" }}
            onClick={() => RemoveTextReview(review.id)}
        >
            <HStack gap="1.5">
                {removingTextReviewIsPending && <Spinner size="xs" />}
                <span>{removingTextReviewIsPending ? "Removing..." : "✕"}</span>
            </HStack>
        </Button>
    )
}

export default RemoveTextReviewBTN
