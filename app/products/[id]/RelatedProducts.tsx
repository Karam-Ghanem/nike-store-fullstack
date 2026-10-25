import MainTitle from "@/app/puplicComponents/MainTitle"
import ProductsGrid from "@/app/puplicComponents/ProductsGrid"
import { Box } from "@chakra-ui/react"
import { ProductWithStocks } from "./page"

const RelatedProducts = ({ currentProduct }: { currentProduct: ProductWithStocks }) => {
    return (
        <>
            <Box className="Related Products">
                <MainTitle title="related products" />
                <ProductsGrid isRelatedProducts={true} productCategory={currentProduct?.category} />
            </Box>
        </>
    )
}

export default RelatedProducts
