'use client'
import { Box, Button, Card, Flex, Separator, VStack } from "@chakra-ui/react";
import { Cart } from "./page";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { User } from "@prisma/client";

const TotalBox = ({ productsCart }: { productsCart: Cart[] }) => {

    const { data: currentUser } = useQuery<User>({
        queryKey: ['user'],
        queryFn: async () => await axios.get(`/api/users/currentUser`).then(res => res.data)
    })

    const randomProduct = productsCart.map(pc => pc)[0]
    const oldPrice = (randomProduct.productCart.price)
    const newPrice = (randomProduct.productCart.priceAfterCoupon!)
    const percentage = Math.ceil((100 * (oldPrice - newPrice)) / oldPrice)

    return (
        <>
            <Card.Root minW={'290px'} bg={'#fafafa'} size={'lg'}>
                <Card.Header>
                    <Card.Title>Cart Totals</Card.Title>
                </Card.Header>
                <Card.Body>
                    <VStack alignItems={'space-between'}>
                        <Flex color={'#52525b'} justifyContent={'space-between'}>
                            <Box>Subtotal</Box>
                            {currentUser?.isUsedCoupon &&
                                <Box
                                    fontWeight="extrabold"
                                    color="purple.600"
                                    letterSpacing="tight"
                                    mt="2"
                                    className="animate-bounce">
                                    {/* total */}
                                    {productsCart.reduce((sum, thisProductCart) => {
                                        return sum + thisProductCart.productQuantity * thisProductCart.productCart.priceAfterCoupon!
                                    }, 0)
                                    }
                                    {" "}$
                                    {/* total */}
                                </Box>}
                            {!currentUser?.isUsedCoupon && <Box>
                                {/* total */}
                                {productsCart.reduce((sum, thisProductCart) => {
                                    return sum + thisProductCart.productQuantity * thisProductCart.productCart.price
                                }, 0)
                                }
                                {" "}$
                                {/* total */}
                            </Box>}
                        </Flex>
                        <Flex justifyContent={'space-between'} alignItems={'center'}>
                            {/* Need Edit After Adding Coupon */}
                            <Box>others</Box>
                            <Box fontSize={12} color={'#6c14d0'}>{currentUser?.isUsedCoupon ? `Coupon With ${percentage}% Applyed` : '0 $'}</Box>
                            {/* Need Edit After Adding Coupon */}
                        </Flex>
                        <Separator />
                        <Flex color={'black'} fontWeight={'bold'} justifyContent={'space-between'}>
                            <Box>Total</Box>
                            {!currentUser?.isUsedCoupon &&
                                <Box>
                                    {productsCart.reduce((sum, thisProductCart) => {
                                        return sum + thisProductCart.productQuantity * thisProductCart.productCart.price
                                    }, 0)
                                    }
                                    $
                                </Box>}

                            {currentUser?.isUsedCoupon &&
                                <VStack>
                                    <Box textDecor={'line-through'}>
                                        {productsCart.reduce((sum, thisProductCart) => {
                                            return sum + thisProductCart.productQuantity * thisProductCart.productCart.price
                                        }, 0)
                                        }
                                        $
                                    </Box>
                                    <Box>
                                        <Box
                                            fontWeight="extrabold"
                                            color="purple.600"
                                            letterSpacing="tight"
                                            mt="2"
                                            className="animate-bounce"
                                        >
                                            {productsCart.reduce((sum, thisProductCart) => {
                                                return sum + thisProductCart.productQuantity * thisProductCart.productCart.priceAfterCoupon!
                                            }, 0)
                                            }
                                            $
                                        </Box>
                                    </Box>
                                </VStack>
                            }
                        </Flex>
                    </VStack>
                </Card.Body>
                <Card.Footer justifyContent="flex-start">
                    <Link href='cart/checkOut'>
                        <Button bg={'#ba1e9a'} _hover={{ bg: '#7008e7' }} size={{ base: 'xs', md: 'md' }}>Check Out</Button></Link>
                </Card.Footer>
            </Card.Root>
        </>
    )
}

export default TotalBox
