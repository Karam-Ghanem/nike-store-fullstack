'use client'
import { HStack } from "@chakra-ui/react"
import { Product } from "../products/ProductsData"
import GoToProductDetailsBTN from "../products/GoToProductDetailsBTN"
import GoToEditProductBTN from "./GoToEditProductBTN"
import ArchiveProductBTN from "./ArchiveProductBTN"
import GoToSingleDiscountBTN from "./GoToSingleDiscountBTN"
import ToggleFavoriteProductIconBTN from "../products/ToggleFavoriteProductIconBTN"
import { usePathname } from "next/navigation"

const ProductCardBTNS = ({product}:{product:Product}) => {
    const pathName = usePathname()
    const editPage = pathName.includes('/dashboard/edit-product')
    const archivePage = pathName.includes('/dashboard/archive-product')
  const productsPage = !pathName.includes('/dashboard')


    const discounts = pathName.includes('dashboard/discounts')

  return (
    <>
          <HStack>
              {productsPage && <GoToProductDetailsBTN productId={product.id} />}
              {editPage && <GoToEditProductBTN productId={product.id} />}
              {archivePage && <ArchiveProductBTN product={product} />}
              {discounts && <GoToSingleDiscountBTN isDiscounted={product.isDiscounted} productId={product.id} />}
              <ToggleFavoriteProductIconBTN product={product} />
          </HStack>
    </>
  )
}

export default ProductCardBTNS
