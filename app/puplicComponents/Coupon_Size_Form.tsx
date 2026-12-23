/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { couponSchema } from "@/app/api/coupon/route"
import TextError from "@/app/puplicComponents/TextError"
import { Box, Button, Flex, HStack, Input, Spinner, Text, VStack } from "@chakra-ui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios"
import { useForm } from "react-hook-form"
import { sizesSchema } from "../api/sizes/route"
import z from 'zod'
import { coupon, size } from "@prisma/client"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"

type DataType = "size" | "coupon"

interface Props<T extends DataType> {
    type: T,
}

const FORM_GRADIENT = "linear-gradient(65deg, #d8b4fe 0%, #e9d5ff 50%, #f9a8d4 100%)"
const INNER_PANEL_GRADIENT = "linear-gradient(135deg, rgba(108, 20, 208, 0.14) 0%, rgba(168, 85, 247, 0.12) 55%, rgba(236, 72, 153, 0.14) 100%)"

const Coupon_Size_Form = <T extends DataType>({ type }: Props<T>) => {
    const addCoupon = async (data: { couponValue: string; discountedPercentage: number }) =>
        await axios.post('/api/coupon', data)
    const addSize = async (value: string) =>
        await axios.post('/api/sizes', { value })

    const queryClient = useQueryClient()

    const { mutate: AddCoupon, isPending: addingCouponPending } = useMutation({
        mutationFn: addCoupon,
        onSuccess: () => {
            toast.success('Coupon Added Successfully !')
            queryClient.invalidateQueries({ queryKey: ['coupons'] })
            reset()
        },
        onError: () => {
            toast.error('Failed On Adding Coupon')
        },
    })

    const { mutate: AddSize, isPending: addingSizePending } = useMutation({
        mutationFn: addSize,
        onSuccess: () => {
            toast.success('Size Added Successfully !')
            queryClient.invalidateQueries({ queryKey: ['sizes'] })
            reset()
        },
        onError: () => {
            toast.error('Failed On Adding Size')
        },
    })

    const AddingInPending = addingCouponPending || addingSizePending

    const currentSchema = type === 'coupon' ? couponSchema : sizesSchema

    const { register, handleSubmit, formState: { errors }, reset } = useForm<z.infer<typeof currentSchema>>({
        resolver: zodResolver(currentSchema),
    })

    const isCoupon = type === "coupon"

    return (
        <Flex my={{ base: 6, sm: 14 }} px={{ base: 3, sm: 6 }} justifyContent="center" w="full">
            <Box
                w="full"
                maxW="600px"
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
                        if (type === "coupon") {
                            const couponValue = (data as coupon).couponValue!
                            const discountedPercentage = (data as coupon).discountedPercentage
                            AddCoupon({ couponValue, discountedPercentage })
                        } else if (type === 'size') {
                            AddSize((data as size).value)
                        }
                    })}
                >
                    <VStack gap={4} alignItems="stretch">
                        <Text
                            fontSize={{ base: "lg", sm: "xl" }}
                            fontWeight="bold"
                            color="#6c14d0"
                            textAlign="center"
                        >
                            {isCoupon ? "Add New Coupon" : "Add New Size"}
                        </Text>

                        <Box
                            style={{ background: INNER_PANEL_GRADIENT }}
                            borderWidth="1px"
                            borderColor="purple.300/60"
                            rounded="xl"
                            p={{ base: 4, sm: 5 }}
                            shadow="inner"
                        >
                            <VStack gap={3.5} alignItems="stretch">
                                <Box>
                                    <Input
                                        {...register(isCoupon ? 'couponValue' : 'value')}
                                        type="text"
                                        bg="white"
                                        color="gray.900"
                                        rounded="xl"
                                        borderWidth="2px"
                                        borderColor="purple.200"
                                        px={4}
                                        placeholder={`Enter New ${isCoupon ? "coupon" : "size"}`}
                                        _placeholder={{ color: "gray.400" }}
                                        _focus={{
                                            borderColor: "#6c14d0",
                                            boxShadow: "0 0 0 3px rgba(108, 20, 208, 0.14)",
                                            outline: "none",
                                        }}
                                    />
                                    <Box mt={1}>
                                        <TextError>
                                            {isCoupon
                                                ? (errors as any).couponValue?.message
                                                : (errors as any).value?.message}
                                        </TextError>
                                    </Box>
                                </Box>

                                {isCoupon && (
                                    <Box>
                                        <Input
                                            {...register('discountedPercentage', { valueAsNumber: true })}
                                            type="number"
                                            bg="white"
                                            color="gray.900"
                                            rounded="xl"
                                            borderWidth="2px"
                                            borderColor="purple.200"
                                            px={4}
                                            placeholder="Enter Discounted Percentage"
                                            _placeholder={{ color: "gray.400" }}
                                            _focus={{
                                                borderColor: "#6c14d0",
                                                boxShadow: "0 0 0 3px rgba(108, 20, 208, 0.14)",
                                                outline: "none",
                                            }}
                                        />
                                        <Box mt={1}>
                                            <TextError>{(errors as any).discountedPercentage?.message}</TextError>
                                        </Box>
                                    </Box>
                                )}
                            </VStack>
                        </Box>

                        <Button
                            type="submit"
                            size="md"
                            w="full"
                            rounded="full"
                            fontWeight="semibold"
                            bg="#6c14d0"
                            color="white"
                            shadow="sm"
                            disabled={AddingInPending}
                            transition="all 0.2s ease"
                            _hover={{
                                bg: "#570fb0",
                                shadow: "md",
                                transform: "translateY(-1px)",
                            }}
                            _active={{ transform: "scale(0.98)" }}
                        >
                            <HStack gap={2}>
                                {AddingInPending && <Spinner size="xs" />}
                                <span>{AddingInPending ? "Adding..." : `Add ${isCoupon ? "Coupon" : "Size"}`}</span>
                            </HStack>
                        </Button>
                    </VStack>
                </form>
            </Box>
        </Flex>
    )
}

export default Coupon_Size_Form
