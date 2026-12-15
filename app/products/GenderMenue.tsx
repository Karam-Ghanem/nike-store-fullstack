import { Button, Menu, Portal } from "@chakra-ui/react"
import { Controller, useFormContext } from "react-hook-form"
import  { ProductFormValues } from "./ProductForm"
import { Gender } from "@prisma/client";
import TextError from "../puplicComponents/TextError";
import { Product } from "./ProductsData";

const GenderMenue = ({ selectedProduct }: { selectedProduct?: Product |null}) => {

    const {control,formState:{errors}} = useFormContext<ProductFormValues>()
    const GenderList = Object.values(Gender);

    return (
        <>
            <Controller
                name="gender"
                control={control}
                render={({ field }) => (
                    <Menu.Root onSelect={
                        (selectedGender) => {
                            field.onChange(selectedGender.value);

                        }

                    }>
                        <Menu.Trigger asChild border={'2px solid #a800b7'} defaultValue={selectedProduct?.gender}>
                            <Button variant="outline" size="sm" defaultValue={''}>
                                {selectedProduct ? field.value ? field.value : selectedProduct.gender : field.value ? field.value : "Select Gender"}

                            </Button>
                        </Menu.Trigger>
                        <Portal>
                            <Menu.Positioner>
                                <Menu.Content>
                                    {GenderList.map(gender => (
                                        <Menu.Item key={gender} value={gender}>{gender}</Menu.Item>
                                    ))}
                                </Menu.Content>
                            </Menu.Positioner>
                        </Portal>
                    </Menu.Root>
                )}
            />
            <TextError>{errors.gender?.message}</TextError >
        </>
        
    )
}

export default GenderMenue
