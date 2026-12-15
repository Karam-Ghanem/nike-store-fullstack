import { Textarea } from "@chakra-ui/react"
import { Controller, useFormContext } from "react-hook-form"
import  { ProductFormValues } from "./ProductForm";
import TextError from "../puplicComponents/TextError";

const DescriptionTextArea = () => {

    const {control,formState:{errors}} = useFormContext<ProductFormValues>()
    return (
        <>
            <Controller
                name="description"
                control={control}
                render={({ field }) => (
                    <Textarea  {...field} placeholder="Product Description" border={'2px solid #a800b7'} />
                )}
            />
            <TextError>{errors.description?.message}</TextError>

        </>
    )
}

export default DescriptionTextArea
