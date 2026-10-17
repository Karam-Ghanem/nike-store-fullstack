'use client'
import { Box, Button, Card, HStack, SimpleGrid, Text } from "@chakra-ui/react"
import Image from "next/image"
import Link from "next/link"
import { FaHeart } from "react-icons/fa"
import { useQuery } from "@tanstack/react-query"
import { product } from "@prisma/client"
import axios from "axios"
import { usePathname } from "next/navigation"

const ProductsGrid = () => {
    const { data: products } = useQuery<product[]>({
        queryKey: ['products'],
        queryFn: () => axios.get('/api/products').then(res => res.data),
        staleTime: 60 * 1000,
        retry: 3,
    })
    const pathName = usePathname()
    const editPage = pathName.includes('/dashboard/edit-product')
    const archivePage = pathName.includes('/dashboard/archive-product')
  return (
    <>
          <Box>
              <Button bg={'#6c14d0'} size={{ base: 'xs', sm: 'xl', md: 'lg' }} marginBottom={{ base: 20, sm: 12 }}>Show All Products </Button>
              <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }} gap={{ sm: 2, md: 10 }} >
                  {products?.map((product) => (
                      <Card.Root scale={{ base: '0.8', sm: '1' }} marginTop={{ base: '-80px', sm: '0' }} key={product.id} maxW="sm" overflow="hidden" bg={'#f6f6f6'} className="shadow-2xl cursor-pointer" _hover={{ transition: '0.5s', transform: "translate(-20px,-20px)" }}>
                          <Image
                              src={product.image || '/LandingPage/landingPagShoese.png'}
                              alt="Green double couch with wooden legs"
                              width={250}
                              height={200}
                              style={{ width: "100%", height: "auto" }}
                          />
                          <Card.Body gap="2">
                              <Card.Title>{product.name}</Card.Title>
                              <Card.Description>
                                  {product.description}
                              </Card.Description>
                              {/* ************************************************************************************** */}
                              <Card.Description>
                                  {product.category}
                              </Card.Description>
                              <Card.Description>
                                  {product.gender}
                              </Card.Description>
                              {/* ********************************************************************************************** */}
                              <Text textStyle="2xl" fontWeight="medium" letterSpacing="tight" mt="2">
                                  {product.price.toString() + " $"}
                              </Text>
                          </Card.Body>
                          <Card.Footer gap="20">
                              <HStack>
                                  {!editPage && !archivePage && <Button variant="solid" bg={'#6c14d0'}>Buy now</Button>}
                                  {editPage && <Link href={`/dashboard/edit-product/${product.id}`}><Button variant="solid" bg={'#ffc107'}>Edit Product</Button></Link>}
                                  {archivePage && <Button
                                      variant="solid"
                                      bg={'#D97706'}
                                      onClick={async () => {;
                                          await axios.patch('/api/products/' + product.id, {
                                              isArchived: true,
                                              archivedAt:new Date(),
                                          })
                                      }}
                                  >
                                      Archive Product
                                  </Button>}
                                  <Link href={''} ><FaHeart color="#6c14d0" /></Link>
                              </HStack>
                          </Card.Footer>
                      </Card.Root>
                  ))}

              </SimpleGrid>
          </Box>
    </>
  )
}

export default ProductsGrid
