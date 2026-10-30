'use client'
import { Button } from "@chakra-ui/react";
import axios from "axios";
import { FaHeart } from "react-icons/fa";
import { ProductWithFav } from "./page";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const ToggleFavoriteProductIconBTN = ({ product }: { product: ProductWithFav }) => {
    const favoriteProductId = product.favorites.find(favorite => favorite.productId == product.id)?.id

    const  addToFavorite = (async (productId:number) => await axios.post('/api/favorite/', { productId}))
    const removeFromFavorite = (async (favProID: number) => await axios.delete('/api/favorite/' + favProID))

    const queryClient = useQueryClient()

    const { mutate: AddToFavorite } = useMutation({
        mutationFn:addToFavorite,
        onSuccess:()=>{
            toast.success("Added to Favorites")
            queryClient.invalidateQueries({ queryKey: ['products'], refetchType: 'active' });
            queryClient.invalidateQueries({ queryKey: ['favorite'], refetchType: 'active' });
        },
        onError:()=>{
            toast.error('Failed to Add to Favorite')
        }
    })
    const { mutate: RemoveFromFavorite } = useMutation({
        mutationFn:removeFromFavorite,
        onSuccess:()=>{
            toast.success("Removed From Favorites")
            queryClient.invalidateQueries({ queryKey: ['products'], refetchType: 'active' });
            queryClient.invalidateQueries({ queryKey: ['favorite'], refetchType: 'active' });
        },
        onError:()=>{
            toast.error('Failed to Remove From Favorite')
        }
    })
    return (
        <>
            <Button
                variant={'solid'}
                bg={'#6c14d0'}
                color={'white'}
                _hover={{ bg: 'white', color: '#6c14d0' }}
                onClick={() => {
                    if (product.favorites.length >= 1) {
                        RemoveFromFavorite(favoriteProductId!)
                    }
                    else {
                        AddToFavorite(product.id)
                    }
                }}>
                <FaHeart />
            </Button>
        </>
    )
}

export default ToggleFavoriteProductIconBTN
