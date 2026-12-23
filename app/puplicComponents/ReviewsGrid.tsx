'use client'
import { Avatar, Box, Card, Flex, SimpleGrid } from "@chakra-ui/react"
import { User } from "@prisma/client"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import ProductGridSkeleton from "../products/ProductGridSkeleton"
import { useSearchParams } from "next/navigation"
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

const REVIEW_GRADIENT = "linear-gradient(65deg, #d8b4fe 0%, #e9d5ff 50%, #f9a8d4 100%)"

const ReviewsGrid = ({
    inintialReviews,
    initialDashboardReviews,
}: {
    inintialReviews?: Review[]
    initialDashboardReviews?: Review[]
}) => {
    const searchParams = useSearchParams()
    const showFilter = searchParams.get('show')

    const { data: reviews, isLoading } = useQuery<Review[]>({
        queryKey: ['review', showFilter, inintialReviews, initialDashboardReviews],
        queryFn: async () => {
            const url = showFilter ? `/api/review/?show=${showFilter}` : `/api/review`
            const res = await axios.get(url)
            return res.data
        },
        retry: 4,
        initialData: inintialReviews ?? initialDashboardReviews,
    })

    if (isLoading) return <ProductGridSkeleton skeletonCount={5} />

    if (reviews!.length < 1) return <MainTitle title="no matching reviews found" />

    return (
        <Box w="full">
            <MainTitle title="reviews" />
            <SimpleGrid
                columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }}
                gap={{ base: 5, md: 6 }}
            >
                {reviews?.map((review) => (
                    <Card.Root
                        key={review.id}
                        w="full"
                        maxW="sm"
                        mx="auto"
                        rounded="2xl"
                        overflow="hidden"
                        borderWidth="1px"
                        borderColor={review.isShowed ? "purple.300" : "gray.200"}
                        style={{ background: REVIEW_GRADIENT }}
                        shadow="sm"
                        transition="all 0.25s ease"
                        _hover={{
                            borderColor: "purple.400",
                            shadow: "lg",
                            transform: "translateY(-4px)",
                        }}
                    >
                        <Card.Body p="5" gap="3" display="flex" flexDirection="column">
                            <Flex
                                justify="space-between"
                                align="center"
                                gap="2"
                            >
                                <Avatar.Root
                                    size="lg"
                                    borderWidth="2px"
                                    borderColor="white"
                                    shadow="xs"
                                >
                                    <Avatar.Image src={review.user.image || ""} />
                                    <Avatar.Fallback
                                        name={review.user.name || "Review"}
                                        bg="purple.700"
                                        color="white"
                                    />
                                </Avatar.Root>

                                <Flex align="center" gap="1.5">
                                    <ToggleReviewStatusBTN review={review} />
                                    <RemoveTextReviewBTN review={review} />
                                </Flex>
                            </Flex>

                            <Card.Title
                                fontSize="md"
                                fontWeight="bold"
                                color="gray.950"
                                lineClamp={1}
                            >
                                {review.user.name}
                            </Card.Title>

                            <Box
                                bg="white/80"
                                borderWidth="1px"
                                borderColor="white/90"
                                rounded="xl"
                                p="3"
                                flex="1"
                            >
                                <Card.Description
                                    fontSize="sm"
                                    color="gray.800"
                                    lineHeight="tall"
                                >
                                    {review.textReview}
                                </Card.Description>
                            </Box>
                        </Card.Body>
                    </Card.Root>
                ))}
            </SimpleGrid>
        </Box>
    )
}

export default ReviewsGrid
