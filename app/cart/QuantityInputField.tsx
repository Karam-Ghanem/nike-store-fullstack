'use client'
import { Box, Button, Flex, Input, Text } from "@chakra-ui/react"
import { useState } from "react"
import { Cart } from "./page"
import axios from "axios"

const QuantityInputField = ({ proCart, productId }: { proCart: Cart, productId :number}) => {
    const [newQuantity, setNewQuantity] = useState(0)
    const [isEnoughQuantity, setIsEnoughQuantity] = useState(true)
    const [isChanged, setIsChanged] = useState(false)
    const [productCartId, setProductCartId] = useState(0)
  return (
    <>
          {!isEnoughQuantity && productCartId == proCart.id &&
              <Text fontSize={12} color={'red'}>No Enough Quantity</Text>
          }
          <Flex alignItems={'center'} justifyContent={'start'} width={150} >
              <Input type="number"
              size={{base:'xs',md:'lg'}}
              maxW={'88px'}
                  min={1}
                  max={proCart.productStock.quantity}
                  border={'1px solid ##ba1e9a'}
                  defaultValue={proCart.productQuantity}
                  onChange={(newQuantity) => {
                      setProductCartId(proCart.id)
                      if (Number(newQuantity.target.value) > proCart.productStock.quantity)
                          setIsEnoughQuantity(false)
                      else {
                          setIsChanged(true)
                          setIsEnoughQuantity(true)
                          setNewQuantity(Number(newQuantity.target.value))
                      }
                  }
                  } />
                  {isEnoughQuantity && isChanged && productCartId == proCart.id && newQuantity != proCart.productQuantity &&
                      <Button
                          size={'xs'}
                          color={'blue'}
                          bg={'white'}
                          _hover={{ bg: "blue", color: 'white' }}
                          disabled={!isEnoughQuantity || !isChanged||newQuantity==0}
                          onClick={async () => await axios.patch(`/api/cart/${proCart.id}`, { newQuantity, productId, productStockId: proCart.productStock.id })}>
                          Update
                      </Button>
                  }
          </Flex>
    </>
  )
}

export default QuantityInputField
