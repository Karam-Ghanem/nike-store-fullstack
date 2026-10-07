import { Box, Button, Card, SimpleGrid, Text } from "@chakra-ui/react"
import { productList } from "../page"
import Image from "next/image"
import Link from "next/link"
import { FaHeart } from "react-icons/fa"

const ProductsGrid = () => {
  return (
    <>
          <Box>
              <Button bg={'#6c14d0'} size={{ base: 'xs', sm: 'xl', md: 'lg' }} marginBottom={{ base: 20, sm: 12 }}>Show All Products </Button>
              <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }} gap={{ sm: 2, md: 10 }} >
                  {productList.map((product) => (
                      <Card.Root scale={{ base: '0.8', sm: '1' }} marginTop={{ base: '-80px', sm: '0' }} key={product.id} maxW="sm" overflow="hidden" bg={'#f6f6f6'} className="shadow-2xl cursor-pointer" _hover={{ transition: '0.5s', transform: "translate(-20px,-20px)" }}>
                          <Image
                              src={product.image}
                              alt="Green double couch with wooden legs"
                              width={250}
                              height={200}
                          />
                          <Card.Body gap="2">
                              <Card.Title>{product.name}</Card.Title>
                              <Card.Description>
                                  {product.description}
                              </Card.Description>
                              <Text textStyle="2xl" fontWeight="medium" letterSpacing="tight" mt="2">
                                  {product.price}
                              </Text>
                          </Card.Body>
                          <Card.Footer gap="20">
                              <Button variant="solid" bg={'#6c14d0'}>Buy now</Button>
                              <Link href={''} ><FaHeart color="#6c14d0" /></Link>
                          </Card.Footer>
                      </Card.Root>
                  ))}

              </SimpleGrid>
          </Box>
    </>
  )
}

export default ProductsGrid
