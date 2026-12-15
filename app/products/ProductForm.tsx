'use client'
import { Box, Flex, SimpleGrid } from "@chakra-ui/react"
import { FormProvider, useForm } from "react-hook-form";
import axios from "axios";
import NameAndPriceField from "./NameAndPriceField";
import UploadingFile from "./UploadingFile";
import CategoryMenue from "./CategoryMenue";
import GenderMenue from "./GenderMenue";
import FormSubmitionButton from "./FormSubmitionButton";
import DescriptionTextArea from "./DescriptionTextArea";
import SizesAndQuantities from "./SizesAndQuantities";
import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod'
import { createProductSchema, editProductSchema } from "../api/products/route";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Product } from "./ProductsData";


// 

interface Props {
    selectedProduct?: Product;
}

type AddProductForm = z.infer<typeof createProductSchema>
type EditProductForm = z.infer<typeof editProductSchema>
type productForm = AddProductForm | EditProductForm


const ProductForm = ({ selectedProduct }: Props) => {


    const activeSchema = selectedProduct?.id ? editProductSchema : createProductSchema
    const addProduct = (async (data: AddProductForm) => await axios.post('/api/products', data))

    const editProduct = (async (data: { data: EditProductForm, selectedProductId: number }) => {
        const {selectedProductId}=data
        await axios.patch('/api/products/' + selectedProductId, data.data)
    })

    const queryClient = useQueryClient()

    const {mutate:AddProduct,isPending:addingProdctIsPending} = useMutation({
        mutationFn:addProduct,
        onSuccess:()=>{
            toast.success("One Product Added Successfully !")
            queryClient.invalidateQueries({queryKey:['products']})
            reset()

        },
        onError:()=>{
            toast.error('Failed On Adding Product')
        }

    })
    const { mutate: EditProduct, isPending: editingProdctIsPending } = useMutation({
        mutationFn: editProduct,
        onSuccess:()=>{
            toast.success("One Product Edited Successfully !")
            queryClient.invalidateQueries({queryKey:['products']})
        },
        onError:()=>{
            toast.error('Failed On Editing Product')
        }
    })


    const selectedQuantities: { sizeId: number, quantity: number }[] = []
    if (selectedProduct?.stocks) {
        for (let i = 0; i < selectedProduct.stocks.length; i++) {
            const sizeId = selectedProduct.stocks.map(stock => stock.sizeId)[i]
            const quantity = selectedProduct.stocks.map(stock => stock.quantity)[i]
            selectedQuantities[i] = { sizeId, quantity }
        }
    }

    const methods = useForm<productForm>({
        resolver: zodResolver(activeSchema),
        defaultValues: {
            description: selectedProduct ? selectedProduct?.description ?? undefined : "",
            gender: selectedProduct && selectedProduct?.gender || undefined,
            category: selectedProduct && selectedProduct?.category || undefined,
            image: selectedProduct ? (selectedProduct?.image || "/LandingPage/landingPagShoese.png") : undefined,
            stocks: selectedQuantities
        }
    })



    const {reset} = methods
    

    return (
        <FormProvider {...methods}>
            <form
                onSubmit={methods.handleSubmit((data) => {
                    if (selectedProduct?.id) {
                        EditProduct({
                            selectedProductId: selectedProduct.id,
                            data: data as EditProductForm,
                        })
                    } else {
                        AddProduct(data as AddProductForm)
                    }
                })}
            >
                <SimpleGrid columns={{ base: 1, md: 2 }} gap={'40px'}>
                    <Box className="Section 1">
                        <NameAndPriceField selectedProduct={selectedProduct} />
                        <UploadingFile/>
                    </Box>
                    <Box className="Section 2" marginTop={-6}>
                        <Box className="Sizes And it's Quantity">
                            <SizesAndQuantities selectedProduct={selectedProduct} />
                        </Box>
                        <Box marginBottom={2} className="Description">
                            <DescriptionTextArea />
                        </Box>
                        <Flex className="Menues">
                            <Box marginRight={4} className="Category Menue">
                                <CategoryMenue selectedProduct={selectedProduct} />
                            </Box>
                            <Box className="Gender Menue">
                                <GenderMenue selectedProduct={selectedProduct} />
                            </Box>
                        </Flex>
                    </Box>
                </SimpleGrid>
                <FormSubmitionButton selectedProduct={selectedProduct} addingProdctIsPending={addingProdctIsPending} editingProdctIsPending={editingProdctIsPending} />
            </form>
        </FormProvider>
    );
};

export default ProductForm;