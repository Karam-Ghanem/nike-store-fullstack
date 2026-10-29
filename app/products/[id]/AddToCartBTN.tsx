import { Button } from "@chakra-ui/react"
import axios from "axios"
import { useRouter } from "next/navigation"
import { ProductWithStocks } from "./page"

const AddToCartBTN = ({ isEnoughQuantity, selectedProductStockId, chosenQuantity, currentProduct, setChosenQuantity }: { isEnoughQuantity: boolean, selectedProductStockId: number, chosenQuantity: number, currentProduct: ProductWithStocks, setChosenQuantity: (newQuantity: number) => void }) => {
    const router = useRouter()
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
                }} >
                Add To Cart</Button>
        </>
    )
}

export default AddToCartBTN
