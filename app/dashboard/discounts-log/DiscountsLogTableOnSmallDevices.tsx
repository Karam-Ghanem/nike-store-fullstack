import { Badge, Box, Card, HStack, SimpleGrid, Span } from "@chakra-ui/react"
import { Discount } from "./page"
import { useSession } from "next-auth/react"
import ShowProductTableBTN from "@/app/myProfile/myOrders/[id]/ShowProductTableBTN"
import DeleteDiscountDialogBTN from "../discounts/DeleteDiscountDialogBTN"

const DiscountsLogTableOnSmallDevices = ({ discounts }: { discounts: Discount[] }) => {
    const { data: session } = useSession()

  return (
    <>
          <SimpleGrid columns={1} gap={5}>
              {discounts!.map(discountProcess =>
                  <Card.Root key={discountProcess.id} flexDirection="row" overflow="hidden" maxW="xl">
                      <Box>
                          <Card.Body>
                              <Card.Title mb="2">{session?.user?.name}</Card.Title>
                              <Card.Description>
                                  <Span fontWeight={'bold'}>Added At</Span>
                                  {` ${discountProcess.createdAt
                                      ? new Date(discountProcess.createdAt).toLocaleDateString('en-GB')
                                      : ""

                                      }`}

                              </Card.Description>
                              <HStack mt="4" >
                                  <Badge color={'#6c14d0'}>type:{discountProcess.discountType} </Badge>
                                  <Badge color={'#6c14d0'}>percent:{discountProcess.discountPercentage} %</Badge>
                              </HStack>
                          </Card.Body>
                          <Card.Footer>
                              <ShowProductTableBTN discountProcessId={discountProcess.id}/>
                              <DeleteDiscountDialogBTN discountProcessId={discountProcess.id}/>
                          </Card.Footer>
                      </Box>
                  </Card.Root>
              )
              }
          </SimpleGrid>
    </>
  )
}

export default DiscountsLogTableOnSmallDevices
