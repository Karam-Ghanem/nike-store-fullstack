import MainTitle from "../puplicComponents/MainTitle"
import ProductsGrid from "../puplicComponents/ProductsGrid"
import PublicController from "../puplicComponents/PuplicController"
import { Product } from "./ProductsData"
import { getInitialProducts } from "./HelperMethod"
import { getPageSize } from "../helperMethod"

const PrdouctsPage =async () => {



  const products = await getInitialProducts()




  const pageSize = await getPageSize('Products')

  if (products&&products.length<1) return <MainTitle title="no products to show"/>

  return (
    <>
    <MainTitle title="products"/>
    <PublicController firstFilterationBy="category" secondFilterationBy="gender" />
      <ProductsGrid ActualProducts={products as Product[]} pageSize={pageSize} />
    </>
  )
}

export default PrdouctsPage

