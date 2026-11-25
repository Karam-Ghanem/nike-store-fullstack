import { Box, Flex, Image, Input, ScrollArea, Separator, Spinner, Text } from "@chakra-ui/react"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { ProductWithFav } from "../products/page"
import { useDebounce } from 'use-debounce';
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

const InputSearch = () => {


    const pathName = usePathname()
    const router = useRouter()
    const [searchWord, setSearchWord] = useState<string>('')
    const productsPage = pathName.includes('/products')
    const editProductsPage = pathName.includes('/dashboard/edit-product')
    const discountsPage = pathName.includes('/dashboard/discounts')



    const [debouncedSearch] = useDebounce(searchWord, 400);

    const { data: products, isLoading, error } = useQuery<ProductWithFav[]>({
        queryKey: ['products-search', debouncedSearch],
        queryFn: async () => {
            if (!debouncedSearch || debouncedSearch.trim() === '') return [];
            const res = await axios.get(`/api/products/?search=${debouncedSearch}`);
            return res.data.products;
        },
        enabled: debouncedSearch.trim().length > 0,
    });

    // useEffect(() => {
    //     window.scrollTo(1000, 1000);
    // }, [debouncedSearch]);

    if (error) return <Text>Error</Text>



    
  return (
    <>
          <Box position={'relative'} width={300}>
              <Input
                  placeholder="Search"
                  bg={'white'}
                  value={searchWord}
                  onChange={(e) => {
                      setSearchWord(e.target.value)
                      if (productsPage)
                          router.push(`/products/?search=${e.target.value}`, { scroll: false })

                      else if (editProductsPage)
                          router.push(`/dashboard/edit-product/?search=${e.target.value}`, { scroll: false })
                      else if (discountsPage)
                          router.push(`/dashboard/discounts/?search=${e.target.value}`, { scroll: false })
                  }}
              />
              {isLoading && debouncedSearch.trim().length > 0 && (
                  <Box position="absolute" right={3} top={3}>
                      <Spinner size="xs" />
                  </Box>
              )}
              {products && products.length > 0 && (
                  <Box as="ul" pos={'absolute'} bg={'white'} width={'100%'} marginTop={1} zIndex={100} shadow="md" borderRadius="md">
                      <ScrollArea.Root height="8.5rem" maxW="lg">
                          <ScrollArea.Viewport>
                              <ScrollArea.Content spaceY="4" textStyle="sm">
                                  {products.map(product => (
                                      <Box key={product.id} >
                                          <Flex justify={'space-between'} alignItems={'center'}
                                              color={'#6c14d0'}
                                              cursor="pointer"
                                              _hover={{ bg: "gray.50" }}
                                              onClick={() => {
                                                if(productsPage)
                                                      router.push(`/products/${product.id}`);
                                                else if(editProductsPage)
                                                    router.push(`/dashboard/edit-product/${product.id}`);
                                                else if(discountsPage)
                                                    router.push(`/dashboard/discounts/${product.id}`);

                                              }}>
                                              <Text
                                                  marginLeft={2}
                                              >
                                                  {product.name}
                                              </Text>
                                              <Image marginRight={2} src={product.image} alt="product img" width={8} height={8} />
                                          </Flex>
                                          <Separator />
                                      </Box>
                                  ))}
                              </ScrollArea.Content>
                          </ScrollArea.Viewport>
                          <ScrollArea.Scrollbar>
                              <ScrollArea.Thumb />
                          </ScrollArea.Scrollbar>
                          <ScrollArea.Corner />
                      </ScrollArea.Root>
                  </Box>
              )}
          </Box>

    </>
  )
}

export default InputSearch
