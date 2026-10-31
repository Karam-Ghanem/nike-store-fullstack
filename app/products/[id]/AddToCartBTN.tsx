import { Button, Spinner } from "@chakra-ui/react"
import axios from "axios"
import { useRouter } from "next/navigation"
import { ProductWithStocks } from "./page"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"

const AddToCartBTN = ({ isEnoughQuantity, selectedProductStockId, chosenQuantity, currentProduct, setChosenQuantity }: { isEnoughQuantity: boolean, selectedProductStockId: number, chosenQuantity: number, currentProduct: ProductWithStocks, setChosenQuantity: (newQuantity: number) => void }) => {
    const router = useRouter()
    const addToCart = (async (data: { productId: number, chosenQuantity: number, selectedProductStockId: number }) => {
         const {productId,chosenQuantity,selectedProductStockId} = data
          await axios.post('/api/cart', { productId, chosenQuantity, selectedProductStockId }
          ) })

    const queryClient = useQueryClient()

    const { mutate: AddToCart,isPending:addingToCartInPending } = useMutation({
        mutationFn: addToCart,
        onSuccess: () => {
            toast.success("Added To Cart Successfully !")
            queryClient.invalidateQueries({queryKey:['products']})
            queryClient.invalidateQueries({queryKey:['cart']})
            router.refresh()
        },
        onError: () => {
            toast.error("Failed To Add To Cart")
        }
    })
    return (
        <>
            <Button
                size={{ base: 'xs', md: 'lg' }}
                bg={'#7008e7'}
                color={'white'}
                _hover={{ bg: '#a800b7', color: 'white' }}
                disabled={!isEnoughQuantity || selectedProductStockId == 0 || chosenQuantity == 0}
                onClick={async () => {
                    axios.post('/api/cart', { productId: currentProduct.id, chosenQuantity, selectedProductStockId })
                    setChosenQuantity(0)
                    router.refresh()
                    const productId = currentProduct.id
                    AddToCart({ productId, chosenQuantity, selectedProductStockId})
                }} >
                {addingToCartInPending ? "Adding...":"Add To Cart" }
                {addingToCartInPending && <Spinner size='md'/>}
                </Button>
        </>
    )
}

export default AddToCartBTN
