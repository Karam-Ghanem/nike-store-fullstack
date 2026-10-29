'use client'
import { Button } from "@chakra-ui/react"
import Link from "next/link";

const GoToProductDetailsBTN = ({ productId }: { productId: number }) => {
    return (
        <>
            <Link href={'/products/' + productId}>
                <Button
                    size={{ base: 'xs', md: 'sm' }}
                    bg={'#f3f1f1'}
                    color={'blue'}
                    _hover={{ bg: 'blue', color: '#f3f1f1' }}
                >
                    Add To Cart
                </Button></Link>
        </>
    )
}

export default GoToProductDetailsBTN;
