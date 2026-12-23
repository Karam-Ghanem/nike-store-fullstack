import { Badge, Box, Card, Flex, HStack, Image, Text, VStack } from "@chakra-ui/react"
import RemoveFromCartBTN from "./RemoveFromCartBTN"
import QuantityInputField from "./QuantityInputField"
import { Cart } from "././page"

const CartCardsForSmallDevices = ({ productsCart }: { productsCart: Cart[] }) => {
    return (
        <VStack align="stretch" gap={4}>
            {productsCart.map(productCart => {
                const { name, image, price, id } = productCart.productCart
                const subtotal = price * productCart.productQuantity

                return (
                    <Card.Root
                        key={productCart.id}
                        minW="290px"
                        bg="white"
                        borderWidth="1px"
                        borderColor="purple.100"
                        rounded="2xl"
                        overflow="hidden"
                        shadow="sm"
                        transition="all 0.2s"
                        _hover={{ borderColor: "purple.300", shadow: "md" }}
                    >
                        <Card.Body p="4" gap="3.5">
                            <HStack gap="3.5" align="center">
                                <Box
                                    boxSize="20"
                                    rounded="xl"
                                    overflow="hidden"
                                    bg="purple.50"
                                    borderWidth="1px"
                                    borderColor="purple.100"
                                    flexShrink={0}
                                >
                                    <Image
                                        src={image}
                                        alt={name}
                                        w="full"
                                        h="full"
                                        objectFit="cover"
                                    />
                                </Box>

                                <VStack align="start" gap="1" flex="1" minW="0">
                                    <Card.Title
                                        fontSize="sm"
                                        fontWeight="semibold"
                                        color="gray.900"
                                        lineClamp={2}
                                        lineHeight="short"
                                    >
                                        {name}
                                    </Card.Title>
                                    <HStack gap="2" align="center" flexWrap="wrap">
                                        <Text fontSize="md" fontWeight="bold" color="#7008e7">
                                            {price} $
                                        </Text>
                                        <Badge colorPalette="purple" variant="subtle" rounded="md" px="2">
                                            Size: {productCart.productStock.size.value}
                                        </Badge>
                                    </HStack>
                                </VStack>
                            </HStack>

                            <Box borderTopWidth="1px" borderColor="purple.50" pt="3">
                                <VStack alignItems="stretch" gap="2.5">
                                    <Flex justifyContent="space-between" alignItems="center">
                                        <Text fontSize="xs" color="#7008e7" fontWeight="bold">
                                            Quantity
                                        </Text>
                                        <QuantityInputField proCart={productCart} productId={id} />
                                    </Flex>

                                    <Flex justifyContent="space-between" alignItems="center">
                                        <Text fontSize="xs" color="gray.500" fontWeight="semibold">
                                            Subtotal
                                        </Text>
                                        <Text fontSize="sm" color="gray.900" fontWeight="bold">
                                            {subtotal} $
                                        </Text>
                                    </Flex>
                                </VStack>
                            </Box>
                        </Card.Body>

                        <Card.Footer
                            px="4"
                            py="2.5"
                            bg="purple.50/40"
                            borderTopWidth="1px"
                            borderColor="purple.100"
                            justifyContent="flex-end"
                        >
                            <RemoveFromCartBTN productCartId={productCart.id} />
                        </Card.Footer>
                    </Card.Root>
                )
            })}
        </VStack>
    )
}

export default CartCardsForSmallDevices
