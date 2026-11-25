'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import OrderTable from "./OrderTable";
import { Box } from "@chakra-ui/react";
import { RequestStatus, User } from "@prisma/client";
import TableSkeleton from "@/app/puplicComponents/TableSkeleton";
import OrderTableOnSmallDevices from "./OrderTableOnSmallDevices";
import PublicController from "@/app/puplicComponents/PuplicController";
import { useSearchParams } from "next/navigation";

export interface OrderItemInterface {
  id: number;
  orderId: number;
  productId: number;
  productStockId: number;
  productStock: {
    quantity: number,

    size: {
      value: string
    }
  };
  quantity: number;
  priceAtPurchase: number;
  createdAt: Date;
  product: {
    id: number;
    name: string;
    description: string | null;
    price: number;
    category: string;
    gender: string;
    image: string;

  }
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
  createdAt:Date|null;
  returnRequestStatus:RequestStatus;
  returnDeadline : number;
}
const MyOrdersPage = () => {


  const searchparams = useSearchParams()

  const statusFilter = searchparams.get('status')
  const orderBy = searchparams.get('orderBy')
  const { data: orders, isLoading } = useQuery<OrderInterface[]>({
    queryKey: ['order', statusFilter, orderBy],
    queryFn:async () => {

      const params = new URLSearchParams(searchparams)

      if (statusFilter) params.append('status',statusFilter)
      if (orderBy) params.append('orderBy', orderBy)
      

      const url = params.toString() ? `/api/order?${params.toString()}` : `/api/order`

      const res = await axios.get(url)
      return res.data
    }
  })

  if (isLoading) return <TableSkeleton title="my orders" />
  if (!orders||orders!.length < 1) return <MainTitle title="no orders to show" />
  return (
    <>
      <MainTitle title="my orders" />
      <Box display={{base:'none',md:'block'}}>
        <PublicController firstFilterationBy="status"/>
          <OrderTable orders={orders!} />
        </Box>
      <Box display={{md:'none'}}>
        <PublicController firstFilterationBy="status" />
        <OrderTableOnSmallDevices orders={orders!} />
      </Box>
    </>
  )
}
export default MyOrdersPage
