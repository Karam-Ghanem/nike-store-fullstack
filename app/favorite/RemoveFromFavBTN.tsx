'use client'

import { Button, Spinner } from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import toast from "react-hot-toast"

const RemoveFromFavBTN = ({ favoriteProductId }: { favoriteProductId: number }) => {


    const removeFromFavorite = (async (favProID: number) => await axios.delete('/api/favorite/' + favProID))

    const queryClient = useQueryClient()

    const { mutate: RemoveFromFavorite, isPending: removingFromFravoriteIsPending } = useMutation({
        mutationFn: removeFromFavorite,
        onSuccess: () => {
            toast.success("Removed From Favorites")
            queryClient.invalidateQueries({ queryKey: ['products'], refetchType: 'active' });
            queryClient.invalidateQueries({ queryKey: ['favorite'], refetchType: 'active' });
        },
        onError: () => {
            toast.error('Failed to Remove From Favorite')
        }
    })
    return (
        <>
            <Button
                size={{ base: 'xs', md: 'sm' }}
                bg={'#f3f1f1'}
                color={'red'}
                _hover={{ bg: 'red', color: '#f3f1f1' }}
                fontWeight={'bold'}
                onClick={() => {
                    RemoveFromFavorite(favoriteProductId)
                }}
            >
                {removingFromFravoriteIsPending ? "Removing..." : "Remove"}
                {removingFromFravoriteIsPending && <Spinner size='md' />}
            </Button>

        </>
    )
}

export default RemoveFromFavBTN
