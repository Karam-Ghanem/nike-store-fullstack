'use client'
import { OrderInterface } from "./page"
import { Badge, Box, Card, Center, Flex, HStack, SimpleGrid, Text, VStack } from "@chakra-ui/react"
import { useSession } from "next-auth/react"
import ShowProductTableBTN from "./[id]/ShowProductTableBTN"
import RemoveOrderDialog from "./RemoveOrderDialog"
import EditOrderPhoneNumberDialog from "./[id]/EditOrderPhoneNumberDialog"
import OrderStatusBadge from "./[id]/OrderStatusBadge"
import EditOrderDeliveryLocationDialog from "./[id]/EditOrderDeliveryLocationDialog"
import SortingArrows from "@/app/puplicComponents/SortingArrows"
import EditReturnDeadLineDialog from "./EditReturnDeadLineDialog"
import ContinueToPayBTN from "./[id]/ContinueToPayBTN"

const OrderTableOnSmallDevices = ({
  orders,
  isDashboard,
}: {
  orders: OrderInterface[]
  isDashboard?: boolean
}) => {
  const { data: session } = useSession()

  return (
    <Box w="full" px={{ base: 2, sm: 4 }}>
      <Center mb={6}>
        <Box
          px={4}
          py={2}
          rounded="full"
          bg="purple.50"
          borderWidth="1px"
          borderColor="purple.200"
          shadow="xs"
        >
          <SortingArrows>
            <Text mx={2} fontSize="sm" fontWeight="semibold" color="purple.800">
              Sorting Total Amount
            </Text>
          </SortingArrows>
        </Box>
      </Center>

      <SimpleGrid columns={1} gap={5}>
        {orders!.map((order) => {
          const isPaid = order.status === "PAID"
          const formattedDate = order.createdAt
            ? new Date(order.createdAt).toLocaleDateString("en-GB")
            : ""

          return (
            <Card.Root
              key={order.id}
              w="full"
              maxW="xl"
              mx="auto"
              overflow="hidden"
              rounded="2xl"
              borderWidth="1px"
              borderColor={isPaid ? "emerald.200" : "purple.200"}
              bg="white"
              shadow="sm"
              transition="all 0.25s ease"
              _hover={{
                borderColor: isPaid ? "emerald.300" : "purple.300",
                shadow: "lg",
                transform: "translateY(-2px)",
              }}
            >
              <Flex
                px={4}
                py={3}
                bgGradient="to-r"
                gradientFrom="purple.100"
                gradientVia="purple.50"
                gradientTo="pink.50"
                borderBottomWidth="1px"
                borderColor="purple.100"
                align="center"
                justify="space-between"
                gap={2}
                flexWrap="wrap"
              >
                <Box minW={0}>
                  <Card.Title fontSize="md" fontWeight="bold" color="gray.900" lineClamp={1}>
                    {session?.user?.name || "Customer"}
                  </Card.Title>
                  <Text fontSize="xs" color="purple.700" fontWeight="medium">
                    Order #{order.id}
                  </Text>
                </Box>

                <Badge
                  colorPalette={isPaid ? "green" : "purple"}
                  variant="subtle"
                  rounded="full"
                  px={3}
                  py={1}
                  fontSize="xs"
                >
                  <OrderStatusBadge status={order.status} />
                </Badge>
              </Flex>

              <Card.Body p={4} gap={3.5}>
                <Box
                  p={3}
                  rounded="xl"
                  bg="purple.50/50"
                  borderWidth="1px"
                  borderColor="purple.100"
                >
                  <Text fontSize="xs" fontWeight="semibold" color="purple.800" mb={1}>
                    Delivery Address
                  </Text>
                  <Card.Description fontSize="sm" color="gray.700" lineHeight="tall">
                    {isPaid
                      ? order.textAddress
                      : isDashboard
                        ? order.textAddress
                        : <EditOrderDeliveryLocationDialog order={order} />}
                  </Card.Description>

                  <Flex mt={2.5} pt={2} borderTopWidth="1px" borderColor="purple.100" justify="space-between" align="center">
                    <Text fontSize="xs" fontWeight="bold" color="gray.600">
                      Added At
                    </Text>
                    <Text fontSize="xs" fontWeight="semibold" color="purple.900">
                      {formattedDate}
                    </Text>
                  </Flex>
                </Box>

                <HStack gap={2} flexWrap="wrap">
                  <Badge
                    colorPalette="purple"
                    variant="solid"
                    bg="#6c14d0"
                    color="white"
                    rounded="lg"
                    px={3}
                    py={1}
                    fontSize="xs"
                    fontWeight="bold"
                  >
                    {order.totalAmount} $
                  </Badge>

                  <Badge
                    colorPalette="gray"
                    variant="subtle"
                    bg="gray.100"
                    color="gray.800"
                    borderWidth="1px"
                    borderColor="purple.100"
                    rounded="lg"
                    px={3}
                    py={1}
                    fontSize="xs"
                  >
                    {isPaid
                      ? order.userPhoneNumber || ""
                      : isDashboard
                        ? order.userPhoneNumber
                        : <EditOrderPhoneNumberDialog order={order} />}
                  </Badge>
                </HStack>
              </Card.Body>

              <Card.Footer
                px={4}
                py={3}
                bg="purple.50/40"
                borderTopWidth="1px"
                borderColor="purple.100"
              >
                <VStack alignItems="stretch" w="full" gap={3}>
                  <Flex gap={2} flexWrap="wrap" align="center">
                    <ShowProductTableBTN orderId={order.id} />
                    <RemoveOrderDialog orderId={order.id} />
                    <EditReturnDeadLineDialog
                      orderId={order.id}
                      currentOrdeReturnDeadline={order.returnDeadline}
                    />
                  </Flex>

                  <Box>
                    {isPaid ? (
                      <Flex
                        align="center"
                        justify="center"
                        py={1.5}
                        px={3}
                        rounded="xl"
                        bg="emerald.50"
                        borderWidth="1px"
                        borderColor="emerald.200"
                      >
                        <Text fontSize="sm" fontWeight="bold" color="emerald.700">
                          Completed ✅
                        </Text>
                      </Flex>
                    ) : (
                      <ContinueToPayBTN order={order} />
                    )}
                  </Box>
                </VStack>
              </Card.Footer>
            </Card.Root>
          )
        })}
      </SimpleGrid>
    </Box>
  )
}

export default OrderTableOnSmallDevices
