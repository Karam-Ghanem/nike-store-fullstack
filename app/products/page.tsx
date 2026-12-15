import type { Metadata } from "next"
import MainTitle from "../puplicComponents/MainTitle"
import ProductsGrid from "../puplicComponents/ProductsGrid"
import PublicController from "../puplicComponents/PuplicController"
import { Product } from "./ProductsData"
import { getInitialProducts } from "./HelperMethod"
import { getPageSize } from "../helperMethod"
import ProductGridSkeleton from "./ProductGridSkeleton"
import { Suspense } from "react"

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Nike Store footwear and products filtered by category and gender.",
}

const PrdouctsPage = async () => {

  const products = await getInitialProducts()
  const pageSize = await getPageSize('Products')

  if (products && products.length < 1) return <MainTitle title="no products to show" />


  return (
    <>
      <MainTitle title="products" />
      <PublicController firstFilterationBy="category" secondFilterationBy="gender" />
      <Suspense fallback={<ProductGridSkeleton skeletonCount={4} />}>
        <ProductsGrid ActualProducts={products as Product[]} pageSize={pageSize} />
      </Suspense>
    </>
  )
}

export default PrdouctsPage