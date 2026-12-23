'use client'
import { Button, Spinner } from "@chakra-ui/react";
import axios from "axios";
import { FaHeart } from "react-icons/fa";
import { Product } from "./ProductsData";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";

const ToggleFavoriteProductIconBTN = ({ product }: { product: Product }) => {
    const {data:session} = useSession()
    const favoriteProductId =session?.user.id && product.favorites!.find(favorite => favorite.productId == product.id)?.id || null

    const  addToFavorite = (async (productId:number) => await axios.post('/api/favorite/', { productId}))
    const removeFromFavorite = (async (favProID: number) => await axios.delete('/api/favorite/' + favProID))

    const queryClient = useQueryClient()

    const { mutate: AddToFavorite,isPending:addingToFavoriteIsPending } = useMutation({
        mutationFn:addToFavorite,
        onSuccess:()=>{
            toast.success("Added to Favorites")
            queryClient.invalidateQueries({ queryKey: ['products'], refetchType: 'active' });
            queryClient.invalidateQueries({ queryKey: ['favNum'], refetchType: 'active' });
        },
        onError:()=>{
            toast.error('Failed to Add to Favorite')
        }
    })
    const { mutate: RemoveFromFavorite,isPending:RemovingFromFavoriteIsPending } = useMutation({
        mutationFn:removeFromFavorite,
        onSuccess:()=>{
            toast.success("Removed From Favorites")
            queryClient.invalidateQueries({ queryKey: ['products'], refetchType: 'active' });
            queryClient.invalidateQueries({ queryKey: ['favorite'], refetchType: 'active' });
            queryClient.invalidateQueries({ queryKey: ['favorite'], refetchType: 'active' });
        },
        onError:()=>{
            toast.error('Failed to Remove From Favorite')
        }
    })

    const processIsPending = addingToFavoriteIsPending || RemovingFromFavoriteIsPending
    return (
        <>
            <Button
            disabled={RemovingFromFavoriteIsPending||addingToFavoriteIsPending}
            size={'xs'}
                variant={'solid'}
                bg={'#6c14d0'}
                color={'white'}
                _hover={{ bg: 'white', color: '#6c14d0' }}
                onClick={() => {
                    if (product.favorites&&product.favorites.length >= 1) {
                        RemoveFromFavorite(favoriteProductId!)
                    }
                    else {
                        AddToFavorite(product.id)
                    }
                }}
            >
                {addingToFavoriteIsPending && "Adding..." }
                {RemovingFromFavoriteIsPending && "Removing..." }
                {processIsPending && <Spinner size='md' />}
                {!processIsPending && <FaHeart />}

                
            </Button>
        </>
    )
}

export default ToggleFavoriteProductIconBTN
