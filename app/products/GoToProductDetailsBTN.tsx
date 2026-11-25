'use client'
import { Button } from "@chakra-ui/react"
import Link from "next/link";

const GoToProductDetailsBTN = ({ productId }: { productId: number }) => {
    return (
        <>
            <Link href={'/products/' + productId}>
                <Button
                    size={{ base: 'xs', md: 'sm' }}
                    bg={'#6c14d0'}
                    color={'white'}
                    _hover={{ bg: 'green'}}
                >
                    Add To Cart
                </Button></Link>
        </>
    )
}

export default GoToProductDetailsBTN;
