'use client'
import MainTitle from "../puplicComponents/MainTitle"
import { Box } from "@chakra-ui/react";
import CartPageContenentOnLargeDevice from "./CartPageContenentOnLargeDevice";
import CartPageContenentOnSmallDevice from "./CartPageContenentOnSmallDevice";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import CartSkeleton from "./CartSkeleton";
import { Cart } from "./page";

const CartPageComponent = ({ initialProductsCart }: { initialProductsCart :Cart[]}) => {
    const { data: productsCart, isLoading } = useQuery<Cart[]>({
        queryKey: ['cart', initialProductsCart],
        queryFn: async() => await axios.get('/api/cart').then(res => res.data),
        staleTime: 0,
        initialData: initialProductsCart
    })

    if (isLoading) return <CartSkeleton />

    if (productsCart!.length < 1) return <MainTitle title="no products in cart" />

  return (
    <>
          <Box className="Cart Page Content On Large Devices" display={{ base: 'none', md: 'block' }}>
              <CartPageContenentOnLargeDevice productsCart={productsCart!} />
          </Box>
          <Box className="Cart Page Content On Small Devices" display={{ base: 'block', md: 'none' }}>
              <CartPageContenentOnSmallDevice productsCart={productsCart!} />
          </Box>
    </>
  )
}

export default CartPageComponent
