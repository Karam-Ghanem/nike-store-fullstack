import { Badge, Box, Card, HStack, Separator, SimpleGrid, Text } from "@chakra-ui/react"
import { product } from "@prisma/client"
import Image from "next/image"

const DiscountedProductsTableOnSmallDevices = ({ discountedProducts }: { discountedProducts: product[] }) => {
  return (
    <>
          <SimpleGrid columns={1} gap={5}>
              {discountedProducts.map(discountedProduct => {
                  const { image, name, category, gender,price } = discountedProduct
                  return (
                      <Card.Root key={discountedProduct.id} flexDirection="row" overflow="hidden" maxW="xl">
                          <Image src={image} width={100} height={25} alt='product img' />
                          <Box>
                              <Card.Body>
                                  <Card.Title mb="2">{name}</Card.Title>
                                  <HStack mt="4">
                                      <Badge>{price} $</Badge>
                                      <Badge>{category}</Badge>
                                      <Badge>{gender}</Badge>
                                  </HStack>
                              </Card.Body>
                              <Separator />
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

export default DiscountedProductsTableOnSmallDevices
