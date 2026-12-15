import type { Metadata } from "next"
import OrderDetails from "@/app/myProfile/myOrders/[id]/page"

export const metadata: Metadata = {
  title: "Order Details",
}

const OrderDetailsPage = () => {
  return (
    <>
      <OrderDetails />
    </>
  )
}

export default OrderDetailsPage