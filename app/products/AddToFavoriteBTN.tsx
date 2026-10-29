'use client'
import { Button } from "@chakra-ui/react";
import axios from "axios";
import { FaHeart } from "react-icons/fa";
import { ProductWithFav } from "./page";
import { useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

const ToggleFavoriteProductIconBTN = ({ product }: { product: ProductWithFav }) => {
    // Need Edit After Add user Model
    // const favoriteProductId = product.favorites.length >= 1 ? product.favorites.map(favProduct => favProduct)[0].id : 1
    const favoriteProductId = product.favorites.find(favorite => favorite.productId == product.id)?.id
    // Need Edit After Add user Model

    const queryClient = useQueryClient()
    return (
        <>
            <Button
                variant={'solid'}
                bg={'#6c14d0'}
                color={'white'}
                _hover={{ bg: 'white', color: '#6c14d0' }}
                onClick={async () => {
                    if (product.favorites.length >= 1) {
                        await axios.delete(`/api/favorite/${favoriteProductId}`);
                    }
                    else {
                        await axios.post('/api/favorite/', { productId: product.id });
                    }
                    queryClient.invalidateQueries({ queryKey: ['products'], refetchType: 'active' });
                    queryClient.invalidateQueries({ queryKey: ['favorites'], refetchType: 'active' });
                }}>
                <FaHeart />
            </Button>
        </>
    )
}

export default ToggleFavoriteProductIconBTN
