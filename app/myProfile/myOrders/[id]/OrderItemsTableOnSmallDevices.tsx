import React from 'react'
import { OrderItemInterface } from '../page'
import { Badge, Box, Card, Flex, HStack, Separator, SimpleGrid, Text } from "@chakra-ui/react"
import Image from 'next/image'

const OrderItemsTableOnSmallDevices = ({ orderItems }: { orderItems: OrderItemInterface[] }) => {
  return (
    <Box w="full" px={{ base: 2, sm: 4 }} mb={10}>
      <SimpleGrid columns={1} gap={5}>
        {orderItems.map((orderItem) => {
          const { image, name, category, gender } = orderItem.product!
          const { quantity, priceAtPurchase } = orderItem
          const { size: { value } } = orderItem.productStock!
          const totalPrice = quantity * priceAtPurchase

          return (
            <Card.Root
              key={orderItem.id}
              w="full"
              maxW="xl"
              mx="auto"
              overflow="hidden"
              rounded="2xl"
              borderWidth="1px"
              borderColor="purple.200"
              bg="white"
              shadow="sm"
              transition="all 0.25s ease"
              _hover={{
                borderColor: "purple.300",
                shadow: "lg",
                transform: "translateY(-2px)",
              }}
            >
              <Flex
                direction={{ base: "column", sm: "row" }}
                align="stretch"
              >
                <Flex
                  w={{ base: "full", sm: "130px" }}
                  minH={{ base: "140px", sm: "auto" }}
                  bgGradient="to-br"
                  gradientFrom="purple.100"
                  gradientVia="purple.50"
                  gradientTo="pink.50"
                  borderBottomWidth={{ base: "1px", sm: "0" }}
                  borderRightWidth={{ base: "0", sm: "1px" }}
                  borderColor="purple.100"
                  p={3}
                  align="center"
                  justify="center"
                  flexShrink={0}
                >
                  <Box
                    w="full"
                    maxW="104px"
                    h="104px"
                    rounded="xl"
                    bg="white"
                    borderWidth="1px"
                    borderColor="purple.100"
                    p={1.5}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    overflow="hidden"
                  >
                    <Image
                      src={image}
                      width={100}
                      height={100}
                      alt="product img"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </Box>
                </Flex>

                <Box flex="1" minW={0} display="flex" flexDirection="column">
                  <Card.Body p={4} gap={3} flex="1">
                    <Card.Title
                      fontSize="md"
                      fontWeight="bold"
                      color="gray.900"
                      lineClamp={1}
                    >
                      {name}
                    </Card.Title>

                    <HStack gap={2} flexWrap="wrap">
                      <Badge
                        bg="purple.50"
                        color="purple.800"
                        borderWidth="1px"
                        borderColor="purple.200"
                        rounded="lg"
                        px={2.5}
                        py={0.5}
                        fontSize="xs"
                      >
                        Quantity: {quantity}
                      </Badge>
                      <Badge
                        bg="purple.50"
                        color="purple.800"
                        borderWidth="1px"
                        borderColor="purple.200"
                        rounded="lg"
                        px={2.5}
                        py={0.5}
                        fontSize="xs"
                      >
                        Size: {value}
                      </Badge>
                    </HStack>

                    <HStack gap={2} flexWrap="wrap" mt="auto" pt={1}>
                      <Badge
                        bg="#6c14d0"
                        color="white"
                        rounded="lg"
                        px={2.5}
                        py={1}
                        fontSize="xs"
                        fontWeight="bold"
                      >
                        {priceAtPurchase} $
                      </Badge>
                      <Badge
                        colorPalette="purple"
                        variant="subtle"
                        rounded="lg"
                        px={2.5}
                        py={1}
                        fontSize="xs"
                      >
                        {category}
                      </Badge>
                      <Badge
                        colorPalette="gray"
                        variant="subtle"
                        rounded="lg"
                        px={2.5}
                        py={1}
                        fontSize="xs"
                      >
                        {gender}
                      </Badge>
                    </HStack>
                  </Card.Body>

                  <Separator borderColor="purple.100" />

                  <Card.Footer
                    px={4}
                    py={3}
                    bg="purple.50/50"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Text fontSize="xs" fontWeight="semibold" color="purple.800">
                      Total price
                    </Text>
                    <Text fontSize="sm" fontWeight="bold" color="#6c14d0">
                      {totalPrice} $
                    </Text>
                  </Card.Footer>
                </Box>
              </Flex>
            </Card.Root>
          )
        })}
      </SimpleGrid>
    </Box>
  )
}

export default OrderItemsTableOnSmallDevices
