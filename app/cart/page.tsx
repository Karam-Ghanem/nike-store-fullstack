import { $Enums } from "@prisma/client";
import MainTitle from "../puplicComponents/MainTitle"
import CartTable from "./CartTable"
import prisma from "@/prisma/client";
import { Box, Button, Card, Field, Flex, Input, Separator, SimpleGrid, Stack, Text, VStack } from "@chakra-ui/react";
import CartPageContenentOnLargeDevice from "./CartPageContenentOnLargeDevice";
import CartPageContenentOnSmallDevice from "./CartPageContenentOnSmallDevice";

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

    }

}


const CartPage = async() => {
  const productsCart = await prisma.cart.findMany({
    include:{
      productCart:{
        include:{
          stocks:{
            include:{
              size:true
            }
          }
        }
      },
      productStock: {
        include: {
          size: true
        }
      }
    }
  })
  if(productsCart.length<1) return <MainTitle title="no products in cart"/>

  return (
    <>
    <MainTitle title="cart"/>
    <Box className="Cart Page Content On Large Devices" display={{base:'none',md:'block'}}>
        <CartPageContenentOnLargeDevice productsCart={productsCart}/>
    </Box>
      <Box className="Cart Page Content On Small Devices" display={{base:'block',md:'none'}}>
        <CartPageContenentOnSmallDevice productsCart={productsCart} />
    </Box>

    </>
  )
}

export default CartPage
