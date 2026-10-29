'use client'
import { couponSchema } from "@/app/api/coupon/route"
import TextError from "@/app/puplicComponents/TextError"
import { Box, Button, Flex, Input } from "@chakra-ui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios"
import { useForm } from "react-hook-form"
import z from 'zod'

export type Coupon = z.infer<typeof couponSchema>

const CouponForm = () => {
    const {register,handleSubmit,formState:{errors} } = useForm<Coupon>({ resolver: zodResolver(couponSchema)})
    return (
        <>
            <Flex marginY={{base:0,sm:20}} justifyContent={'center'} >
                <Box bg={'#f6f6f6'} minW={{base:500}} padding={100}>
                    <form onSubmit={handleSubmit(async(data)=>{
                            await axios.post('/api/coupon', { couponValue:data.couponValue })
                    })}>
                        <Input {...register('couponValue')} type="text" marginBottom={2}  placeholder="Enter New Coupon" border={'2px solid #a800b7'} />
                        <TextError>{errors.couponValue?.message}</TextError>
                        <Button  type="submit" size={'xs'} bg={'#6a13cc'}>Add Coupon</Button>
                    </form>
                </Box>
            </Flex>
        </>
    )
}

export default CouponForm
