'use client'
import { Box, Button, Flex, Input } from "@chakra-ui/react"
import axios from "axios"
import { useState } from "react"

const CouponForm = () => {
    const [couponValue,setCouponValue] = useState<string>('')
    return (
        <>
            <Flex marginY={{base:0,sm:20}} justifyContent={'center'} >
                <Box bg={'#f6f6f6'} minW={{base:500}} padding={100}>
                    <form onSubmit={async(e)=>{
                        e.preventDefault()
                        await axios.post('/api/coupon',{couponValue})
                        setCouponValue("")
                    }}>
                        <Input type="text" marginBottom={2} value={couponValue} onChange={(couponValue)=>{setCouponValue(couponValue.target.value)}} placeholder="Enter New Coupon" border={'2px solid #a800b7'} />
                        <Button disabled={couponValue===""} type="submit" size={'xs'} bg={'#6a13cc'}>Add Coupon</Button>
                    </form>
                </Box>
            </Flex>
        </>
    )
}

export default CouponForm
