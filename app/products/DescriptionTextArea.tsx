import { Textarea } from "@chakra-ui/react"
import { Controller, useFormContext } from "react-hook-form"
import ProductForm from "./ProductForm";

const DescriptionTextArea = () => {

    const {control} = useFormContext<ProductForm>()
    return (
        <>
            <Controller
                name="description"
                control={control}
                render={({ field }) => (
                    <Textarea  {...field} placeholder="Product Description" border={'2px solid #a800b7'} />
                )}
            />
        </>
    )
}

export default DescriptionTextArea
