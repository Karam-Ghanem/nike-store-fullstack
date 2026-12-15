import React from 'react'
import { OrderItemInterface } from '../page'
import { Badge, Box, Card, HStack, Separator, SimpleGrid, Text } from "@chakra-ui/react"
import Image from 'next/image'

const OrderItemsTableOnSmallDevices = ({ orderItems }: { orderItems: OrderItemInterface[] }) => {

  return (
    <>
          <SimpleGrid columns={1} gap={5}>
              {orderItems.map(orderItem =>{
                const {image,name,category,gender} = orderItem.product!
                const {quantity,priceAtPurchase} = orderItem
                  const { size: { value } } = orderItem.productStock!
                return(
                    <Card.Root key={orderItem.id} flexDirection="row" overflow="hidden" maxW="xl">
                        <Image src={image} width={100} height={25} alt='product img' />
                        <Box>
                            <Card.Body>
                                <Card.Title mb="2">{name}</Card.Title>
                                <Card.Description>
                                    Quantity : {quantity}
                                    
                                    Size : {value}

                                </Card.Description>
                                <HStack mt="4">
                                    <Badge>{priceAtPurchase} $</Badge>
                                    <Badge>{category}</Badge>
                                    <Badge>{gender}</Badge>
                                </HStack>
                            </Card.Body>
                            <Separator/>
                            <Card.Footer fontWeight={'bold'} >
                                <Text>Total price : {quantity * priceAtPurchase} $</Text>
                            </Card.Footer>
                        </Box>
                    </Card.Root>
                )
              }
              )
              }
          </SimpleGrid>
    </>
  )
}

export default OrderItemsTableOnSmallDevices
