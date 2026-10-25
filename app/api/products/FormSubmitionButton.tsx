import { CustomProduct } from "@/app/products/ProductForm"
import { Button } from "@chakra-ui/react"

const FormSubmitionButton = ({ selectedProduct }: { selectedProduct?: CustomProduct }) => {
    return (
        <>
            <Button
                type="submit"
                // bg={'#6b13cf'}
                bg={selectedProduct ? "#ffc107" : "#155dfc"}
                color="white"
                marginTop={4}
                size={{base:'xs',md:'md',lg:'lg'}}
            >
                {selectedProduct?.id ? "Edit Product" : "Add Product"}
            </Button>
        </>
    )
}

export default FormSubmitionButton
