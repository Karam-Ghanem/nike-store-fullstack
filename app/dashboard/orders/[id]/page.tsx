import type { Metadata } from "next"
import OrderDetails from "@/app/myProfile/myOrders/[id]/page"

export const metadata: Metadata = {
  title: "Order Items",
}

const orderItemsPage = () => {
  return (
    <>
      <OrderDetails />
    </>
  )
}

export default orderItemsPage