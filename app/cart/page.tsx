'use client'
import { $Enums } from "@prisma/client";
import MainTitle from "../puplicComponents/MainTitle"
import { Box } from "@chakra-ui/react";
import CartPageContenentOnLargeDevice from "./CartPageContenentOnLargeDevice";
import CartPageContenentOnSmallDevice from "./CartPageContenentOnSmallDevice";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import CartSkeleton from "./CartSkeleton";

export interface Cart{
  id: number,
  productId: number,
  productQuantity: number,
  productStock:{
    quantity:number;
    id:number;
    size:{
      value:string
    }
  }
    productCart: {
        id: number;
        name: string;
        image: string;
        description: string | null;
        price: number;
        createdAt: Date;
        updatedAt: Date;
        category: $Enums.Category;
        gender: $Enums.Gender;
        isArchived: boolean | null;
        archivedAt: Date | null;
      priceAfterCoupon:number|null
    }
}


const CartPage = () => {
  const { data: productsCart = [],isLoading } = useQuery<Cart[]>({
    queryKey:['cart'],
    queryFn:()=>axios.get('/api/cart').then(res=>res.data),
    staleTime:0
  })
  if (isLoading) return <CartSkeleton/>

  if(productsCart.length<1) return <MainTitle title="no products in cart"/>

  return (
    <>
    <MainTitle title="cart"/>
    <Box className="Cart Page Content On Large Devices" display={{base:'none',md:'block'}}>
        <CartPageContenentOnLargeDevice productsCart={productsCart} />
    </Box>
      <Box className="Cart Page Content On Small Devices" display={{base:'block',md:'none'}}>
        <CartPageContenentOnSmallDevice productsCart={productsCart} />
    </Box>
    </>
  )
}

export default CartPage
