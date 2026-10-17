import { CustomProduct } from "@/app/products/ProductForm"
import { Button } from "@chakra-ui/react"

const FormSubmitionButton = ({ selectedProduct }: { selectedProduct?: CustomProduct | null }) => {
    return (
        <>
            <Button type="submit" bg={'#6b13cf'} color="white" marginTop={4}>
                {selectedProduct ? "Edit Produc" : "Add Produc"}
            </Button>
        </>
    )
}

export default FormSubmitionButton
