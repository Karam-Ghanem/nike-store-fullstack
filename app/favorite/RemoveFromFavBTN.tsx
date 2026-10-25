'use client'

import { Button } from "@chakra-ui/react"
import axios from "axios"
import { useRouter } from "next/navigation"

const RemoveFromFavBTN = ({ favoriteProductId }: { favoriteProductId: number }) => {
    const router = useRouter()
    return (
        <>
            <Button
                size={{ base: 'xs', md: 'sm' }}
                bg={'#f3f1f1'}
                color={'red'}
                _hover={{ bg: 'red', color: '#f3f1f1' }}
                fontWeight={'bold'}
                onClick={async () => {
                    await axios.delete(`/api/favorite/${favoriteProductId}`)
                    router.refresh()
                }}
            >
                Remove
            </Button>

        </>
    )
}

export default RemoveFromFavBTN
