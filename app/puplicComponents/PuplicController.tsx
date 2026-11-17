'use client'
import { Center, Flex } from "@chakra-ui/react"
import FilterByComponent from "./FilterByComponent"

import InputSearch from "./InputSearch"
import { usePathname } from "next/navigation"

const PublicController = ({ firstFilterationBy, secondFilterationBy, productPage }: { firstFilterationBy?: string, secondFilterationBy?: string, productPage?:boolean }) => {

const pathName = usePathname()
const productsPage = pathName.includes('products')

  return (
    <Center marginBottom={20}>
      <Flex flexDir={{ base: 'column', md: 'row' }}
        justifyContent={'space-between'}
        gap={10}
        className="bg-linear-65 from-purple-300 to-pink-300"
        padding={{ base: 1, lg: 10 }}
      >
        {productPage && <InputSearch page={productsPage ? 'products' : 'edit-product'} />}
        {firstFilterationBy && <FilterByComponent filterationBy={firstFilterationBy} />}
        {secondFilterationBy && <FilterByComponent filterationBy={secondFilterationBy} />}
      </Flex>
    </Center>
  )
}
export default PublicController