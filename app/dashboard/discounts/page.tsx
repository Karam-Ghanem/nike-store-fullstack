'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import ProductsGrid from "@/app/puplicComponents/ProductsGrid"
import DiscountOnCategory from "./DiscountOnCategory"
import { Box, Separator } from "@chakra-ui/react"
import SeconaryTitle from "./SeconaryTitle"
import PublicController from "@/app/puplicComponents/PuplicController"

const DiscountsPage = () => {
  return (
    <>
      <MainTitle title="Discounts"/>
      <DiscountOnCategory/>
      <Box marginY={100}>
        <Separator size={'lg'} />
      </Box>
      <SeconaryTitle title="Single Product Discount"/>
      <PublicController  firstFilterationBy="category" secondFilterationBy="gender"/>
      <ProductsGrid/>
    </>
  )
}

export default DiscountsPage
