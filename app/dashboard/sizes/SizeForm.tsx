'use client'
import { Box, Button, Flex, Input } from "@chakra-ui/react"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useState } from "react"

const SizeForm = () => {
    const [value, setSizeValue] = useState<string>('')
    const router = useRouter()
    return (
        <>
            <Flex marginY={{ base: 0, sm: 20 }} justifyContent={'center'} >
                <Box bg={'#f6f6f6'} minW={{ base: 500 }} padding={100}>
                    <form onSubmit={async (e) => {
                        e.preventDefault()
                        await axios.post('/api/sizes', {value})
                        router.refresh()
                        setSizeValue("")
                    }}>
                        <Input type="text" marginBottom={2} value={value} onChange={(sizeValue) => { setSizeValue(sizeValue.target.value) }} placeholder="Enter New Size" border={'2px solid #a800b7'} />
                        <Button disabled={value === ""} type="submit" size={'xs'} bg={'#6a13cc'}>Add Size</Button>
                    </form>
                </Box>
            </Flex>
        </>
    )
}

export default SizeForm
