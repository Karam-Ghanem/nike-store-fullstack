'use client'
import {  Card, Field, Input, Stack } from "@chakra-ui/react"
import ApplyCouponBTN from "./ApplyCouponBTN"
import { useState } from "react"

const CouponBox = () => {
    const [enteredCouponValue, setEnteredCouponValue] = useState<string>('')
  return (
    <>
          <Card.Root minW={'290px'} bg={'#fafafa'} size={'lg'} >
              <Card.Header>
                  <Card.Title>Apply Coupon</Card.Title>
                  <Card.Description color={'#52525b'}>
                      Enter your coupon code if you have one.
                  </Card.Description>
              </Card.Header>
              <Card.Body>
                  <Stack gap="4" w="full">
                      <Field.Root>
                          <Input onInput={(enteredCouponValue) => setEnteredCouponValue(enteredCouponValue.currentTarget.value)} placeholder="Enter Coupon" />
                      </Field.Root>
                  </Stack>
              </Card.Body>
              <Card.Footer justifyContent="flex-start">
                  <ApplyCouponBTN enteredCouponValue={enteredCouponValue}/>
              </Card.Footer>
          </Card.Root>
    </>
  )
}

export default CouponBox
