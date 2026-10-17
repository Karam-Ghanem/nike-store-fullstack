import { Button, Menu, Portal } from "@chakra-ui/react"
import { Controller, useFormContext } from "react-hook-form"
import ProductForm, { CustomProduct } from "./ProductForm"
import { Category } from "@prisma/client";

const CategoryMenue = ({selectedProduct}:{selectedProduct?:CustomProduct|null}) => {
    // const { control } = useForm<ProductForm>({
    //     defaultValues: {
    //         category: selectedProduct && selectedProduct?.category || undefined,
    // }});

    const {control} = useFormContext<ProductForm>()

    const CategoryList = Object.values(Category);

  return (
    <>
          <Controller
              name="category"
              control={control}
              render={({ field }) => (
                  <Menu.Root onSelect={(selectedCategory) => field.onChange(selectedCategory.value)} >
                      <Menu.Trigger asChild border={'2px solid #a800b7'} defaultValue={selectedProduct ? selectedProduct.category : ""}>
                          <Button variant="outline" size="sm">
                              {selectedProduct ? field.value ? field.value : selectedProduct.category : field.value ? field.value : "Select Category"}
                          </Button>
                      </Menu.Trigger>
                      <Portal>
                          <Menu.Positioner>
                              <Menu.Content>
                                  {CategoryList.map(category => (
                                      <Menu.Item key={category} value={category}>{category}</Menu.Item>
                                  ))}
                              </Menu.Content>
                          </Menu.Positioner>
                      </Portal>
                  </Menu.Root>
              )}
          />
    </>
  )
}

export default CategoryMenue
