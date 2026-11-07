import { OrderInterface } from "./page"
import { Badge, Box, Card, HStack, SimpleGrid } from "@chakra-ui/react"
import { useSession } from "next-auth/react"
import ShowOrderItemBTN from "./[id]/ShowOrderItemBTN"
import RemoveOrderDialog from "./RemoveOrderDialog"
import EditOrderPhoneNumberDialog from "./[id]/EditOrderPhoneNumberDialog"
import OrderStatusBadge from "./[id]/OrderStatusBadge"
import EditOrderDeliveryLocationDialog from "./[id]/EditOrderDeliveryLocationDialog"
const OrderTableOnSmallDevices = ({ orders }: { orders: OrderInterface[] }) => {
    const {data:session} = useSession()
  return (
    <>
    <SimpleGrid columns={1} gap={5}>
              {orders.map(order =>

                  <Card.Root key={order.id} flexDirection="row" overflow="hidden" maxW="xl">
                      <Box>
                          <Card.Body>
                              <Card.Title mb="2">{session?.user?.name}</Card.Title>
                              <Card.Description>
                                <EditOrderDeliveryLocationDialog order={order}/>
                                {/* {order.textAddress} */}
                              </Card.Description>
                              <HStack mt="4">
                                  <Badge>
                                    <OrderStatusBadge status={order.status}/>
                                  </Badge>
                                  <Badge>{order.totalAmount} $</Badge>
                                  <Badge>
                                    <EditOrderPhoneNumberDialog order={order}/>
                                </Badge>
                              </HStack>
                          </Card.Body>
                          <Card.Footer>
                              <ShowOrderItemBTN orderId={order.id} />
                              <RemoveOrderDialog orderId={order.id} />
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
