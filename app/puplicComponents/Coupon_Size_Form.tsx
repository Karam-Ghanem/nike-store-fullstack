/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { couponSchema } from "@/app/api/coupon/route"
import TextError from "@/app/puplicComponents/TextError"
import { Box, Button, Flex, Input } from "@chakra-ui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios"
import { useForm } from "react-hook-form"
import { sizesSchema } from "../api/sizes/route"
import z from 'zod'
import { coupon, size } from "@prisma/client"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { Spinner } from "@chakra-ui/react"


type DataType = "size" | "coupon"


interface Props<T extends DataType> {
    type: T,
}
const Coupon_Size_Form =<T extends DataType>({ type }: Props<T>) => {

    const addCoupon = (async (data: { couponValue: string ,discountedPercentage:number}) => await axios.post('/api/coupon', data))
    const addSize = (async (value: string) => await axios.post('/api/sizes', { value }))

    const queryClient = useQueryClient()

    const { mutate: AddCoupon,isPending:addingCouponPending } = useMutation({
        mutationFn:addCoupon,
        onSuccess:()=>{
            toast.success('Coupon Added Successfully !')
            queryClient.invalidateQueries({ queryKey: ['coupons']})
            reset()
        },
        onError:()=>{
            toast.error('Failed On Adding Coupon')
        }
        
    })

    const { mutate: AddSize,isPending:addingSizePending } = useMutation({
        mutationFn: addSize,
        onSuccess:()=>{
            toast.success('Size Added Successfully !')
            queryClient.invalidateQueries({ queryKey: ['sizes']})
            reset()
        },
        onError:()=>{
            toast.error('Failed On Adding Size')
        }
        
    })

    const AddingInPending = addingCouponPending || addingSizePending


    const currentSchema = type=='coupon' ? couponSchema : sizesSchema

    const { register, handleSubmit, formState: { errors }, reset } = useForm<z.infer<typeof currentSchema>>({ resolver: zodResolver(currentSchema) })
    return (
        <>
            <Flex marginY={{ base: 0, sm: 20 }} justifyContent={'center'} >
                <Box bg={'#f6f6f6'} minW={{ base: 500 }} padding={100}>
                    <form onSubmit={handleSubmit(async (data) => {
                        if(type=="coupon"){
                            const couponValue = (data as coupon).couponValue!
                            const discountedPercentage= (data as coupon).discountedPercentage
                            AddCoupon({ couponValue,discountedPercentage})
                        }
                        else if(type=='size'){
                            AddSize((data as size).value)
                        }
                    })}>
                        <Input {...register(type == "coupon" ? 'couponValue' : 'value')} type="text" marginBottom={2} placeholder={`Enter New ${type=="coupon"?"coupon" : "size"}`} border={'2px solid #a800b7'} />
                        <TextError>
                            {type === "coupon"
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                ? (errors as any).couponValue?.message
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                : (errors as any).value?.message}
                        </TextError>
                        {type === "coupon"&&
                        <Box>
                                <Input
                                    {...register('discountedPercentage', { valueAsNumber: true })}
                                    type="number"
                                    marginBottom={2}
                                    placeholder={`Enter Discounted Percentage `}
                                    border={'2px solid #a800b7'}
                                />                                {type === "coupon" && <TextError>{(errors as any).discountedPercentage?.message}</TextError>}
                        </Box>

                            
                        }

                        <Button  type="submit" size={'xs'} bg={'#6a13cc'}>{
                            AddingInPending ? 
                                "Adding...  "  
                                :
                                ` Add ${type == "coupon" ? "Coupon" : "Size"} `
                            }
                            {AddingInPending && <Spinner size="sm" />}
                        </Button>
                    </form>
                </Box>
            </Flex>
        </>
    )
}

export default Coupon_Size_Form
