import { Input } from "@chakra-ui/react"
import  { CustomProduct } from "./ProductForm"
import {  useFormContext } from "react-hook-form"

const NameAndPriceField = ({ selectedProduct }: { selectedProduct?: CustomProduct | null }) => {
  const { register } = useFormContext() 
  return (
<>
          <Input defaultValue={selectedProduct?.name} {...register("name")} marginBottom={2} placeholder="Product Name" border={'2px solid #a800b7'} />
          <Input defaultValue={Number(selectedProduct?.price)||0} {...register("price", { valueAsNumber: true })} marginBottom={2} placeholder="Product Price" type="number" border={'2px solid #a800b7'} />
</>
  )
}

export default NameAndPriceField
