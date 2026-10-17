import { Input } from "@chakra-ui/react"
import ProductForm, { CustomProduct } from "./ProductForm"
import { useForm, useFormContext } from "react-hook-form"

const NameAndPriceField = ({ selectedProduct }: { selectedProduct?: CustomProduct | null }) => {
    // const { register } = useForm<ProductForm>();
  const { register } = useFormContext() // retrieve all hook methods
  return (
<>
          <Input defaultValue={selectedProduct?.name} {...register("name")} marginBottom={2} placeholder="Product Name" border={'2px solid #a800b7'} />
          <Input defaultValue={Number(selectedProduct?.price)} {...register("price", { valueAsNumber: true })} marginBottom={2} placeholder="Product Price" type="number" border={'2px solid #a800b7'} />
</>
  )
}

export default NameAndPriceField
