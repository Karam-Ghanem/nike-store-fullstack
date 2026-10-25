'use client'
import { Button } from "@chakra-ui/react"

const AddToCartBTN = () => {
    return (
        <>
            <Button
            size={{base:'xs',md:'sm'}}
                bg={'#f3f1f1'}
                color={'blue'}
                _hover={{ bg: 'blue', color: '#f3f1f1' }}
            >
                Add To Cart
            </Button>
        </>
    )
}

export default AddToCartBTN;
