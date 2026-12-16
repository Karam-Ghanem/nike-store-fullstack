import { OrderInterface } from "./page"
import { Badge, Box, Card, Center, Flex, HStack, SimpleGrid, Span, Text, VStack } from "@chakra-ui/react"
import { useSession } from "next-auth/react"
import ShowProductTableBTN from "./[id]/ShowProductTableBTN"
import RemoveOrderDialog from "./RemoveOrderDialog"
import EditOrderPhoneNumberDialog from "./[id]/EditOrderPhoneNumberDialog"
import OrderStatusBadge from "./[id]/OrderStatusBadge"
import EditOrderDeliveryLocationDialog from "./[id]/EditOrderDeliveryLocationDialog"
import SortingArrows from "@/app/puplicComponents/SortingArrows"
import EditReturnDeadLineDialog from "./EditReturnDeadLineDialog"
import ContinueToPayBTN from "./[id]/ContinueToPayBTN"


const OrderTableOnSmallDevices = ({ orders, isDashboard }: { orders: OrderInterface[], isDashboard?: boolean }) => {
    const {data:session} = useSession()
  return (
    <>
    <Center marginBottom={8}>
        <SortingArrows>
          <Text marginX={2}>Sorting Total Amount</Text>
        </SortingArrows>
    </Center>

    <SimpleGrid columns={1} gap={5}>
              {orders!.map(order =>

                  <Card.Root key={order.id} flexDirection="row" overflow="hidden" maxW="xl">
                      <Box>
                          <Card.Body>
                              <Card.Title mb="2">{session?.user?.name}</Card.Title>
                              <Card.Description>
                        {order.status == "PAID" && order.textAddress}
                        {order.status != "PAID" &&
                          (isDashboard ? order.textAddress : <EditOrderDeliveryLocationDialog order={order} />)
                        }
                          <Span fontWeight={'bold'}>Added At</Span>
                          {` ${order.createdAt
                            ? new Date(order.createdAt).toLocaleDateString('en-GB')
                            : ""

                            }`}

                              </Card.Description>
                              <HStack mt="4">
                                  <Badge>
                                    <OrderStatusBadge status={order.status}/>
                                  </Badge>
                                  <Badge>{order.totalAmount} $</Badge>
                                  <Badge>
                          {order.status == "PAID" && order.userPhoneNumber || ""}
                          {order.status != "PAID" &&
                            (isDashboard ? order.userPhoneNumber : <EditOrderPhoneNumberDialog order={order} />)
                          }
                                </Badge>
                              </HStack>
                          </Card.Body>
                          <Card.Footer>
                          <VStack alignItems={'start'}>
                        <Flex>
                          <ShowProductTableBTN orderId={order.id} />
                          <RemoveOrderDialog orderId={order.id} />
                          <EditReturnDeadLineDialog orderId={order.id} currentOrdeReturnDeadline={order.returnDeadline} />
                        </Flex>
                        {order.status == "PAID" ? <Text color={'green'}>Completed ✅ </Text> : <ContinueToPayBTN order={order} />}

                          </VStack>



                          </Card.Footer>
                      </Box>
                  </Card.Root>
              )
              }
    </SimpleGrid>


    </>
  )
}

export default OrderTableOnSmallDevices
