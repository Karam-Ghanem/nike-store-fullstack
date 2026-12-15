import type { Metadata } from "next";
import { Product, Productstock } from "@/app/products/ProductsData";
import { RequestStatus, User } from "@prisma/client";
import MyOrdersPageComponent from "./[id]/MyOrdersPageComponent";
import MainTitle from "@/app/puplicComponents/MainTitle";
import { getInitialMyOrders } from "./HelperMethod/helperMethod";
import { getPageSize } from "@/app/helperMethod";
import { Suspense } from "react";
import TableSkeleton from "@/app/puplicComponents/TableSkeleton";

export const metadata: Metadata = {
  title: "My Orders",
};

export interface OrderItemInterface {
  id: number;
  orderId: number;
  productId: number;
  productStockId: number;
  productStock?: Productstock
  quantity: number;
  priceAtPurchase: number;
  createdAt: Date;
  product?: Product

}

export interface OrderInterface {
  id: number;
  userId: string;
  user: User;
  totalAmount: number;
  status: string;
  userPhoneNumber: string | null;
  latitude: number;
  longitude: number;
  textAddress: string;
  orderItems: OrderItemInterface[];
  createdAt: Date | null;
  returnRequestStatus: RequestStatus;
  returnDeadline: number;
}
const MyOrdersPage = async () => {


  const myOrders = await getInitialMyOrders()

  const pageSize = await getPageSize('My Orders')


  return (
    <>
      <MainTitle title="my orders" />
      <Suspense fallback={<TableSkeleton title="return reques" />}>
        <MyOrdersPageComponent pageSize={pageSize} initialMyOrders={myOrders as OrderInterface[]} />
      </Suspense>
    </>
  )
}
export default MyOrdersPage