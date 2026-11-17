import MainTitle from "@/app/puplicComponents/MainTitle"
import ProductsGrid from "@/app/puplicComponents/ProductsGrid"
import PublicController from "@/app/puplicComponents/PuplicController"

const EditProduct = () => {
  return (
    <>
    <MainTitle title="edit product"/>
    <PublicController productPage={true}/>
    <ProductsGrid/>
    </>
  )
}

export default EditProduct
