'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import OrderTable from "./OrderTable";
import { Box } from "@chakra-ui/react";
import { User } from "@prisma/client";
import TableSkeleton from "@/app/puplicComponents/TableSkeleton";
import OrderTableOnSmallDevices from "./OrderTableOnSmallDevices";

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
  createdAt:Date|null
}
const MyOrdersPage = () => {

  const { data: orders, isLoading } = useQuery<OrderInterface[]>({
    queryKey: ['order'],
    queryFn: () => axios.get('/api/order').then(res => res.data)
  })



  if (isLoading) return <TableSkeleton title="my orders" />

  if (orders!.length < 1) return <MainTitle title="no orders to show" />

  return (
    <>
      <MainTitle title="my orders" />
      
      <Box display={{base:'none',md:'block'}}>
          <OrderTable orders={orders!} />
        </Box>
      <Box display={{md:'none'}}>
          <OrderTableOnSmallDevices orders={orders!}/>
      </Box>
    </>
  )
}

export default MyOrdersPage
