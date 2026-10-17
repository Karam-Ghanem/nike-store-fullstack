'use client'
import { Box, Button, Checkbox, Flex, Menu, Portal, SimpleGrid, Text, Textarea } from "@chakra-ui/react"
import { Input } from "@chakra-ui/react"
import { Category, Gender } from "@prisma/client";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface ProductStocks {
    sizeId: number;
    quantity: number
}
interface ProductForm {
    name: string;
    description: string;
    price: number;
    image: string;
    category: Category
    gender: Gender
    stocks: ProductStocks[]
}
const ProductForm = () => {
    const CategoryList = Object.values(Category)
    const GenderList = Object.values(Gender)
    const Sizes = ["30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47"];
    const [checkedSizes, setCheckedSizes] = useState<string[]>([])

    const { register } = useForm<ProductForm>()


    return (
        <Box marginBottom={20}>
            <form>
                <SimpleGrid columns={2} gap={'40px'} >
                    <Box className="Section 1 ">
                        <Input  {...register("name")} marginBottom={2} placeholder="Product Name" border={'2px solid #a800b7'} />
                        <Input  {...register("price")} marginBottom={2} placeholder="Procuct Price" type="number" border={'2px solid #a800b7'} />
                        <Input type="file" {...register('image')} />
                    </Box>
                    <Box className="Section 2" marginTop={-6}>
                        <Box className="Sizes And it's Quantity ">
                            <Box marginBottom={5} className="Sizes">
                                <Text>Sizes : </Text>
                                <Box padding={2} border={'2px solid #a800b7'}>
                                    {Sizes.map((size, index) =>
                                        <>
                                            <Checkbox.Root key={index} marginEnd={4} onCheckedChange={(e) => {
                                                if (e.checked)
                                                    setCheckedSizes([...checkedSizes, size])
                                                else {
                                                    setCheckedSizes(checkedSizes.filter((cs) => cs !== size))
                                                }
                                            }}>
                                                <Checkbox.HiddenInput />
                                                <Checkbox.Control />
                                                <Checkbox.Label>{size}</Checkbox.Label>
                                            </Checkbox.Root>
                                        </>
                                    )}
                                </Box>
                            </Box>
                            <SimpleGrid columns={5} gap={10}>
                                {checkedSizes.map((checkedSize, index) =>
                                    <Box key={checkedSize} marginBottom={2} className="Quantities" >
                                        <Text>quantity for size {checkedSize}</Text>
                                        <Input  {...register(`stocks.${index}.quantity` as const, { valueAsNumber: true })} type="number" border={'2px solid #a800b7'} />
                                    </Box>
                                )}
                            </SimpleGrid>

                        </Box>





                        <Box marginBottom={2} className="Description">
                            <Textarea placeholder="Product Description" border={'2px solid #a800b7'} />
                        </Box>
                        <Flex className="Menues ">
                            <Box marginRight={4} className="Category Menue">
                                <Menu.Root >
                                    <Menu.Trigger asChild border={'2px solid #a800b7'}>
                                        <Button variant="outline" size="sm">
                                            Open
                                        </Button>
                                    </Menu.Trigger>
                                    <Portal>
                                        <Menu.Positioner>
                                            <Menu.Content>
                                                {CategoryList.map(category =>
                                                    <Menu.Item {...register('category')} key={category} value="new-txt">{category.toLocaleLowerCase()}</Menu.Item>
                                                )}
                                            </Menu.Content>
                                        </Menu.Positioner>
                                    </Portal>
                                </Menu.Root>
                            </Box>
                            <Box className="Gender Menue">
                                <Menu.Root>
                                    <Menu.Trigger asChild border={'2px solid #a800b7'}>
                                        <Button variant="outline" size="sm">
                                            Open
                                        </Button>
                                    </Menu.Trigger>
                                    <Portal>
                                        <Menu.Positioner>
                                            <Menu.Content>
                                                {GenderList.map(gender =>
                                                    <Menu.Item {...register('gender')} key={gender} value="new-txt">{gender.toLocaleLowerCase()}</Menu.Item>
                                                )}
                                            </Menu.Content>
                                        </Menu.Positioner>
                                    </Portal>
                                </Menu.Root>
                            </Box>
                        </Flex>

                    </Box>
                </SimpleGrid>
                <Button bg={'#6b13cf'} >Add Product</Button>
            </form>
        </Box>

    )
}

export default ProductForm
