'use client'
import { Box, Flex, SimpleGrid } from "@chakra-ui/react"
import { $Enums, Category, Gender, size } from "@prisma/client";
import { FormProvider, useForm } from "react-hook-form";
import axios from "axios";
import NameAndPriceField from "./NameAndPriceField";
import UploadingFile from "./UploadingFile";
import CategoryMenue from "./CategoryMenue";
import GenderMenue from "./GenderMenue";
import FormSubmitionButton from "../api/products/FormSubmitionButton";
import DescriptionTextArea from "./DescriptionTextArea";
import SizesAndQuantities from "./SizesAndQuantities";
import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod'
import { createProductSchema } from "../api/products/route";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
interface ProductStocks {
    sizeId: number;
    quantity: number;
}

interface ProductForm {
    name: string;
    description: string;
    price: number;
    category: Category;
    gender: Gender;
    image: string;
    stocks: ProductStocks[];
}
export interface CustomProduct {
    name: string;
    id: number;
    description: string | null;
    price: number;
    createdAt: Date;
    updatedAt: Date;
    category: $Enums.Category;
    gender: $Enums.Gender;
    image: string | null;
    stocks: { sizeId: number, quantity: number, productId: number, size: size }[]
}
interface Props {
    selectedProduct?: CustomProduct;
}

type productForm = z.infer<typeof createProductSchema>

const ProductForm = ({ selectedProduct }: Props) => {


    const addProduct = (async (data: productForm) => await axios.post('/api/products', data))

    const editProduct = (async (data: {data:productForm,selectedProductId:number}) => {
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
    if (selectedProduct) {
        for (let i = 0; i < selectedProduct?.stocks.length; i++) {
            const sizeId = selectedProduct.stocks.map(stock => stock.sizeId)[i]
            const quantity = selectedProduct.stocks.map(stock => stock.quantity)[i]
            selectedQuantities[i] = { sizeId, quantity }
        }
    }

    const methods = useForm<productForm>({
        resolver: zodResolver(createProductSchema),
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
            <form onSubmit={methods.handleSubmit( (data) => {
                if (selectedProduct?.id) {
                    EditProduct({ selectedProductId: selectedProduct.id ,data})
                } else {
                    AddProduct(data)
                }
            })}>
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
                {/* <FormSubmitionButton selectedProduct={selectedProduct} addingProdctIsPending={true} editingProdctIsPending={true} /> */}
            </form>
        </FormProvider>
    );
};

export default ProductForm;