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



type DataType = "size" | "coupon"


interface Props<T extends DataType> {
    type: T,
}
const Coupon_Size_Form =<T extends DataType>({ type }: Props<T>) => {
    const currentSchema = type=='coupon' ? couponSchema : sizesSchema

    const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof currentSchema>>({ resolver: zodResolver(currentSchema) })
    return (
        <>
            <Flex marginY={{ base: 0, sm: 20 }} justifyContent={'center'} >
                <Box bg={'#f6f6f6'} minW={{ base: 500 }} padding={100}>
                    <form onSubmit={handleSubmit(async (data) => {
                        if(type=="coupon"){
                            await axios.post('/api/coupon', { couponValue: (data as coupon).couponValue })
                        }
                        else if(type=='size'){
                            await axios.post('/api/sizes', { value: (data as size).value })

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
                        <Button type="submit" size={'xs'} bg={'#6a13cc'}>Add {type=="coupon" ? "Coupon" : "Size"}</Button>
                    </form>
                </Box>
            </Flex>
        </>
    )
}

export default Coupon_Size_Form
