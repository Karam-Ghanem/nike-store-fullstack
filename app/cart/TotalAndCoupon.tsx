import { Box, Button, Card, Field, Flex, Input, Separator, Stack, VStack } from "@chakra-ui/react";
import { Cart } from "./page";
const TotalAndCoupon = ({ productsCart }: { productsCart :Cart[]}) => {
  return (
    <>
          <Box className="Total" marginY={{base:10,md:0}}>
              <Card.Root minW={'290px'} bg={'#fafafa'} size={'lg'}>
                  <Card.Header>
                      <Card.Title>Cart Totals</Card.Title>
                  </Card.Header>
                  <Card.Body>
                      <VStack alignItems={'space-between'}>
                          <Flex color={'#52525b'} justifyContent={'space-between'}>
                              <Box>Subtotal</Box>
                              <Box>
                                  {/* total */}
                                  {productsCart.reduce((sum, thisProductCart) => {
                                      return sum + thisProductCart.productQuantity * thisProductCart.productCart.price
                                  }, 0)
                                  }
                                  {" "}$
                                  {/* total */}
                              </Box>
                          </Flex>
                          <Flex justifyContent={'space-between'}>
                              {/* Need Edit After Adding Coupon */}
                              <Box>others</Box>
                              <Box>0 $</Box>
                              {/* Need Edit After Adding Coupon */}
                          </Flex>
                          <Separator />
                          <Flex color={'black'} fontWeight={'bold'} justifyContent={'space-between'}>
                              <Box>Total</Box>
                              <Box>
                                  {/* Need Edit After Adding Coupon */}
                                  {productsCart.reduce((sum, thisProductCart) => {
                                      return sum + thisProductCart.productQuantity * thisProductCart.productCart.price
                                  }, 0)
                                  }
                                  {" "}$
                                  {/* Need Edit After Adding Coupon */}

                              </Box>
                          </Flex>
                      </VStack>
                  </Card.Body>
                  <Card.Footer justifyContent="flex-start">
                      <Button bg={'#ba1e9a'} _hover={{ bg: '#7008e7' }} size={{ base: 'xs', md: 'md' }}>Check Out</Button>
                  </Card.Footer>
              </Card.Root>
          </Box>
          <Box className="Coupon">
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
                              <Input placeholder="Enter Coupon" />
                          </Field.Root>
                      </Stack>
                  </Card.Body>
                  <Card.Footer justifyContent="flex-start">
                      <Button size={{ base: 'xs', md:'md'}} bg={'#ba1e9a'} _hover={{ bg: '#7008e7' }}>Apply</Button>
                  </Card.Footer>
              </Card.Root>
          </Box>
    </>
  )
}

export default TotalAndCoupon
