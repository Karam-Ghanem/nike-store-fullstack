'use client'
import { Box, Button, Card, HStack, SimpleGrid, Spinner, Text } from "@chakra-ui/react"
import Image from "next/image"
import Link from "next/link"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Category } from "@prisma/client"
import axios from "axios"
import { usePathname, useSearchParams } from "next/navigation"
import ToggleFavoriteProductIconBTN from "../products/ToggleFavoriteProductIconBTN"
import GoToProductDetailsBTN from "../products/GoToProductDetailsBTN"
import { ProductWithFav } from "../products/page"
import ProductGridSkeleton from "../products/ProductGridSkeleton"
import toast from 'react-hot-toast';
import { useState } from "react"
import MainTitle from "./MainTitle"

const ProductsGrid = ({ isRelatedProducts, productCategory, isInLandingPage }: { isRelatedProducts?: boolean, productCategory?: Category, isInLandingPage ?:boolean}) => {


    const [archivedProductId, setArchivedProductId] = useState(0)

    const searchParams = useSearchParams();
    const categoryFilter = searchParams.get("category");
    const genderFilter = searchParams.get("gender");


    const { data: responseData,isLoading } = useQuery<{ products: ProductWithFav[]; userId: string | null }>({
        queryKey: ['products', categoryFilter, genderFilter],
        queryFn: async () => {

            const params = new URLSearchParams();
            if (categoryFilter) params.append("category", categoryFilter);
            if (genderFilter) params.append("gender", genderFilter);


            const url = params.toString() ? `/api/products?${params.toString()}` : '/api/products';


            const res = await axios.get(url);
            return res.data;
        },
        staleTime:0,
        retry: 3,
    });

    const archiveProduct = (async (product: ProductWithFav) => await axios.patch('/api/products/'+ product.id+'/archive', { isArchived: true, archivedAt: new Date() }))

        const queryClient = useQueryClient()

        const {mutate:ArchiveProduct,isPending:archivingIsPending} = useMutation({
            mutationFn:archiveProduct,
            onSuccess:()=>{
                toast.success('Archived successfully !')
                queryClient.invalidateQueries({ queryKey: ['products']})
            },
            onError:()=>{
                toast.error("Archiving failed")
            }
        })
    
    const products = responseData?.products || [];
    const userId = responseData?.userId || null;

    const showedProducts = isRelatedProducts ? products?.filter(relproduct => relproduct.category == productCategory) : products

    const pathName = usePathname()
    const editPage = pathName.includes('/dashboard/edit-product')
    const archivePage = pathName.includes('/dashboard/archive-product')


    const existInCart = (product: ProductWithFav) => {
        let result;
        if (product.carts.find(productCart => productCart.productId == product.id)?.id)
            result = true
        else
            result = false

        return result
    }


    if (isLoading) return <ProductGridSkeleton skeletonCount={10} />

    if (showedProducts.length < 1) return <MainTitle title="No matching products found"/>






  return (
    <>
          <Box>
            <Link href={'/products'}>
                  <Button bg={'#6c14d0'} size={{ base: 'xs', sm: 'xl', md: 'lg' }} marginBottom={{ base: 20, sm: 12 }}>Show All Products </Button>
            </Link>
              <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }} gap={{ sm: 2, md: 10 }} >
                  {showedProducts?.map((product,index) => {
                      if (isInLandingPage && index>=3) return ; // to show just 3 products
                      const IsInFavoriteUser = product.favorites.find(favorite => favorite.productId == product.id && favorite.userId == userId)?.id
                      return (
                          (
                              <Card.Root scale={{ base: '0.8', sm: '1' }} marginTop={{ base: '-80px', sm: '0' }} key={product.id} maxW="sm" overflow="hidden" bg={IsInFavoriteUser ? "#FECDD3" : "#f6f6f6"} className="shadow-2xl cursor-pointer" _hover={{ transition: '0.5s', transform: "translate(-5px,-5px)" }}>
                                  <Link href={`/products/${product.id}`}>
                                      <Image
                                          src={product.image || '/LandingPage/landingPagShoese.png'}
                                          alt="Green double couch with wooden legs"
                                          width={250}
                                          height={200}
                                          style={{ width: "100%", height: "auto" }}
                                      /></Link>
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
                                          {!editPage && !archivePage && <GoToProductDetailsBTN productId={product.id} />}
                                          {editPage && <Link href={`/dashboard/edit-product/${product.id}`}>
                                              <Button variant="solid" bg={'#ffc107'}>Edit Product</Button></Link>}
                                          {archivePage && !editPage &&

                                              (existInCart(product) ?
                                                  <Text cursor={'disabled'} color={'red'}>Exist in Cart</Text>
                                                  :
                                                  (
                                                  <Button
                                                      variant="solid"
                                                      bg={'#D97706'}
                                                  onClick={() => {
                                                      ArchiveProduct(product)
                                                      setArchivedProductId(product.id)
                                                  }}
                                              >

                                                  {
                                                      (archivingIsPending && (archivedProductId == product.id)) ?
                                                          "Archiving...  "
                                                          :
                                                          "Archive Product"
                                                  }
                                                  {(archivingIsPending && (archivedProductId == product.id)) && <Spinner size="sm" />}
                                                  </Button>
                                                  ))
                                          }



                                          <ToggleFavoriteProductIconBTN product={product} />
                                      </HStack>
                                  </Card.Footer>
                              </Card.Root>
                          ))
                  }
                  )
                  }

              </SimpleGrid>
          </Box>
    </>
  )
}

export default ProductsGrid
