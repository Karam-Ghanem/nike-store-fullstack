import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { getInitialProductsCart } from "../HelperMethod/helperMethod";
import { Cart } from "../page";
import CheckOutpageComponent from "./CheckOutpageComponent";
import authOptions from "@/app/auth/authOptions";
import MainTitle from "@/app/puplicComponents/MainTitle";

export const metadata: Metadata = {
  title: "Checkout",
};

export interface Address {
  textAddress: string;
  latlng: {
    lat: number,
    lng: number
  }
}


const CheckOutpage = async () => {

  const session = await getServerSession(authOptions)

  if (!session)
    return <MainTitle title="un authorized" />

  const unConfirmedOrder = await getInitialProductsCart()

  if (!unConfirmedOrder || (unConfirmedOrder && unConfirmedOrder.length < 1))
    return <MainTitle title="no order to show" />

  return (
    <>
      <CheckOutpageComponent initialUnConfirmedOrder={unConfirmedOrder as Cart[]} />
    </>
  )
}

export default CheckOutpage