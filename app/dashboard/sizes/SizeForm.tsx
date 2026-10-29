'use client'
import { Box, Button, Flex, Input } from "@chakra-ui/react"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { sizesSchema } from "@/app/api/sizes/route"
import z from 'zod'
import TextError from "@/app/puplicComponents/TextError"

export type Size = z.infer<typeof sizesSchema>

const SizeForm = () => {
    const router = useRouter()
    const {register,formState:{errors},handleSubmit } = useForm<Size>({ resolver: zodResolver(sizesSchema) })
    return (
        <>
            <Flex marginY={{ base: 0, sm: 20 }} justifyContent={'center'} >
                <Box bg={'#f6f6f6'} minW={{ base: 500 }} padding={100}>
                    <form onSubmit={handleSubmit(async (data)=>{
                        await axios.post('/api/sizes', { value:data.value })
                            router.refresh()
                    })}>
                        <Input {...register('value')} type="text" marginBottom={2} placeholder="Enter New Size" border={'2px solid #a800b7'} />
                        <TextError>{errors.value?.message}</TextError>
                        <Button  type="submit" size={'xs'} bg={'#6a13cc'}>Add Size</Button>
                    </form>
                </Box>
            </Flex>
        </>
    )
}

export default SizeForm
