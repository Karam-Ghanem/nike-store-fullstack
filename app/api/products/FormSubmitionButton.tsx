import { CustomProduct } from "@/app/products/ProductForm"
import { Button, Spinner } from "@chakra-ui/react"

const FormSubmitionButton = ({ selectedProduct, addingProdctIsPending, editingProdctIsPending }: { selectedProduct?: CustomProduct, addingProdctIsPending:boolean, editingProdctIsPending:boolean }) => {

    const AddingInPending = addingProdctIsPending || editingProdctIsPending
    return (
        <>
            <Button
                type="submit"
                bg={selectedProduct ? "#ffc107" : "#155dfc"}
                color="white"
                marginTop={4}
                size={{base:'xs',md:'md',lg:'lg'}}
            >
                {/* {selectedProduct?.id ? "Edit Product" : "Add Product"} */}

                {AddingInPending ?
                    `  ${selectedProduct ? "Editing..." : "Adding..."} `
                    :
                    `  ${selectedProduct ? "Edit" : "Add"}  Product`
                }
                {AddingInPending && <Spinner size="sm" />}
            </Button>
        </>
    )
}

export default FormSubmitionButton
