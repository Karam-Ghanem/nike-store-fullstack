import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { Product, Productstock } from "../products/ProductsData";
import CartPageComponent from "./CartPageComponent";
import { getInitialProductsCart } from "./HelperMethod/helperMethod";
import authOptions from "../auth/authOptions";
import MainTitle from "../puplicComponents/MainTitle";

export const metadata: Metadata = {
  title: "Shopping Cart",
};

export interface Cart {
  id: number,
  productId: number,
  productQuantity: number,
  productStock: Productstock;
  productCart: Product
}


const CartPage = async () => {

  const session = await getServerSession(authOptions)
  if (!session)
    return <MainTitle title="Sign in required" />


  const productsCart = await getInitialProductsCart()

  return (
    <>
      {productsCart && productsCart.length > 1 && <MainTitle title="cart" />}
      <CartPageComponent initialProductsCart={productsCart as Cart[]} />
    </>
  )
}

export default CartPage