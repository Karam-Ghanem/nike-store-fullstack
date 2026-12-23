'use client'
import { Box, Button, Center, HStack, Spinner, Text, Textarea } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import z from 'zod'
import TextError from "../puplicComponents/TextError"
import axios from "axios"
import { reviewSchema } from "../api/review/route"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { $Enums, review } from "@prisma/client"

export type ReviewType = z.infer<typeof reviewSchema>

interface User {
    image: string | null;
    id: string;
    role: $Enums.Role;
    name: string | null;
    email: string | null;
    emailVerified: Date | null;
    isUsedCoupon: boolean | null;
    review: review
}

const FORM_GRADIENT = "linear-gradient(65deg, #d8b4fe 0%, #e9d5ff 50%, #f9a8d4 100%)"

const TextReviewForm = () => {
    const { data: currentuser } = useQuery<User>({
        queryKey: ['user'],
        queryFn: async () => await axios.get(`/api/users/currentUser`).then(res => res.data)
    })

    const userHaveReview = (currentuser && currentuser?.review?.id) ? true : false

    const { register, handleSubmit, reset, formState: { errors } } = useForm<ReviewType>({
        resolver: zodResolver(reviewSchema)
    })

    const addTextReview = async (textReview: string) => {
        await axios.post('/api/review/', { textReview })
    }

    const queryClient = useQueryClient()

    const { mutate: AddTextReview, isPending: addingTextReviewisPending } = useMutation({
        mutationFn: addTextReview,
        onSuccess: () => {
            toast.success('Text Review Added Successfully !')
            queryClient.invalidateQueries({ queryKey: ['review'] })
            queryClient.invalidateQueries({ queryKey: ['user'] })
        },
        onError: () => {
            toast.error('Failed To Add Review')
        }
    })

    return (
        <Center className="review form" w="full" px={{ base: 3, sm: 6 }} mt={{ base: 12, md: 16 }}>
            <Box
                w="full"
                maxW="800px"
                style={{ background: FORM_GRADIENT }}
                rounded="2xl"
                borderWidth="1px"
                borderColor="purple.200"
                p={{ base: 5, sm: 8, md: 10 }}
                shadow="md"
                transition="all 0.25s ease"
                _hover={{ borderColor: "purple.300", shadow: "lg" }}
            >
                <form
                    onSubmit={handleSubmit(async (data) => {
                        const { textReview } = data
                        AddTextReview(textReview)
                        reset()
                    })}
                >
                    <Center mb={{ base: 5, md: 7 }}>
                        <Text
                            fontSize={{ base: "xl", sm: "2xl" }}
                            color="#6c14d0"
                            fontWeight="bold"
                            letterSpacing="tight"
                        >
                            Add Your Review
                        </Text>
                    </Center>

                    <Textarea
                        {...register('textReview')}
                        bg="white"
                        color="gray.900"
                        minH="120px"
                        rounded="xl"
                        borderWidth="2px"
                        borderColor="purple.100"
                        p="4"
                        shadow="xs"
                        placeholder="Enter Your Review"
                        _placeholder={{ color: "gray.400" }}
                        _focus={{
                            borderColor: "#6c14d0",
                            boxShadow: "0 0 0 3px rgba(108, 20, 208, 0.14)",
                            outline: "none",
                        }}
                    />

                    <Box mt="1.5">
                        <TextError>{errors.textReview?.message}</TextError>
                    </Box>

                    {!userHaveReview && (
                        <Button
                            type="submit"
                            mt="5"
                            px="7"
                            rounded="full"
                            fontWeight="semibold"
                            bg="#6c14d0"
                            color="white"
                            shadow="sm"
                            disabled={userHaveReview || addingTextReviewisPending}
                            transition="all 0.2s ease"
                            _hover={{
                                bg: "#570fb0",
                                shadow: "md",
                                transform: "translateY(-1px)",
                            }}
                            _active={{ transform: "scale(0.98)" }}
                        >
                            <HStack gap="2">
                                {addingTextReviewisPending && <Spinner size="xs" />}
                                <span>{addingTextReviewisPending ? "Sending..." : "Send"}</span>
                            </HStack>
                        </Button>
                    )}
                </form>
            </Box>
        </Center>
    )
}

export default TextReviewForm
