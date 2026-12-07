import MainTitle from "@/app/puplicComponents/MainTitle"
import ProductsGrid from "@/app/puplicComponents/ProductsGrid"
import { Box } from "@chakra-ui/react"
import { Product } from "../ProductsData"

const RelatedProducts = ({ currentProduct }: { currentProduct: Product }) => {
    return (
        <>
            <Box className="Related Products">
                <MainTitle title="related products" />
                <ProductsGrid pageSize={3} isRelatedProducts={true} productCategory={currentProduct?.category} />
            </Box>
        </>
    )
}

export default RelatedProducts
