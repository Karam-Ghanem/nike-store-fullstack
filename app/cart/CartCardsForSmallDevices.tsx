import { Box, Card, Flex, Text, VStack } from "@chakra-ui/react"
import { Avatar } from "@chakra-ui/react"
import RemoveFromCartBTN from "./RemoveFromCartBTN"
import QuantityInputField from "./QuantityInputField"
import { Cart } from "././page"
const CartCardsForSmallDevices = ({ productsCart }: { productsCart: Cart[] }) => {
    return (
        <>
            {productsCart.map(productCart => {
                const { name, image, price, id } = productCart.productCart

                return (
                    <Card.Root key={productCart.id} minW="290px" marginBottom={3} bg={'#fafafa'}  >
                        <Card.Body gap="2" >
                            <Avatar.Root size="2xl" shape="rounded">
                                <Avatar.Image src={image} />
                                <Avatar.Fallback name="product img" />
                            </Avatar.Root>
                            <Card.Title mb="2">{name}</Card.Title>
                            <Card.Description asChild>
                                <VStack alignItems={'stretch'}>
                                    <Flex justifyContent={'space-between'}>
                                        <Box><Text color={'#7008e7'} fontWeight={'bold'}>price</Text>{price} $</Box>
                                    </Flex>
                                    <Flex justifyContent={'space-between'}>
                                        <Text color={'#7008e7'} fontWeight={'bold'}>Size</Text>
                                        <Text>{productCart.productStock.size.value}</Text>
                                    </Flex>
                                    <Flex justifyContent={'space-between'}>
                                        <Text color={'#7008e7'} fontWeight={'bold'}>Quantity</Text>
                                        <QuantityInputField proCart={productCart} productId={id} />
                                    </Flex>
                                </VStack>

                            </Card.Description>


                        </Card.Body>
                        <Card.Footer justifyContent="flex-end">
                            <RemoveFromCartBTN productCartId={productCart.id} />
                        </Card.Footer>
                    </Card.Root>

                )
            }
            )}
        </>
    )
}

export default CartCardsForSmallDevices