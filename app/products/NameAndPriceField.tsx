import {  Input } from "@chakra-ui/react"
import ProductForm, { CustomProduct } from "./ProductForm"
import {  useFormContext } from "react-hook-form"
import TextError from "../puplicComponents/TextError"

const NameAndPriceField = ({ selectedProduct }: { selectedProduct?: CustomProduct | null }) => {
  const { register, formState: { errors } } = useFormContext<ProductForm>() 
  return (
<>
          <Input defaultValue={selectedProduct?.name} {...register("name")} marginBottom={2} placeholder="Product Name" border={'2px solid #a800b7'} />
          <TextError>{errors.name?.message}</TextError>
          <Input defaultValue={Number(selectedProduct?.price)||0} {...register("price", { valueAsNumber: true })} marginBottom={2} placeholder="Product Price" type="number" border={'2px solid #a800b7'} />
          <TextError>{errors.price?.message}</TextError>
</>
  )
}

export default NameAndPriceField
