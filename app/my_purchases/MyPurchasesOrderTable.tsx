'use client'
import { Center, Table } from "@chakra-ui/react"
import ShowProductTableBTN from "../myProfile/myOrders/[id]/ShowProductTableBTN"
import { OrderInterface } from "../myProfile/myOrders/page"
import ReturnOrderDialogBTN from "./ReturnOrderDialogBTN"
import OrderStatusBadge from "../myProfile/myOrders/[id]/OrderStatusBadge"
import AlertMessage from "./AlertMessage"
import { RequestStatus } from "@prisma/client"

const MyPurchasesOrderTable = ({ myPurchases, setReturnStatus }: { myPurchases: OrderInterface[], setReturnStatus: (returnStatus:RequestStatus)=>void }) => {

    const isTimeLimitExceeded = (orderAddedAt: Date, returnDeadline:number) => {

        const now = new Date();
        const orderDate = new Date(orderAddedAt);
        const diffInMs = now.getTime() - orderDate.getTime();
        // const diffInHours = diffInMs / (1000 * 60 * 60);
        const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
        // const isMoreThanoneHour= diffInHours > 1; 
        // const isMoreThan12Day = diffInDays > 13
        const isLimitExceeded = diffInDays > returnDeadline
        if (isLimitExceeded) return true
        return false
    }
  return (
    <>
          <Center >
              < Table.Root size="sm" showColumnBorder maxW={800}>
                  <Table.Header>
                      <Table.Row>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Order</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Added At</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Show Products</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Return</Table.ColumnHeader>
                      </Table.Row>
                  </Table.Header>
                  <Table.Body>
                      {myPurchases!.map((order, index) => {

                          return (
                              <Table.Row key={order.id}>
                                  <Table.Cell color={'#7008e7'} textAlign={'center'}>{index + 1}</Table.Cell>
                                  <Table.Cell color={'#7008e7'} textAlign={'center'}>
                                      {order.createdAt
                                          ? new Date(order.createdAt).toLocaleDateString('en-GB')
                                          : ""}
                                  </Table.Cell>
                                  <Table.Cell textAlign={'center'}>
                                      <ShowProductTableBTN orderId={order.id} />
                                  </Table.Cell>
                                  <Table.Cell textAlign={'center'}>

                                      {order.returnRequestStatus == "NOTREQUESTED" ?
                                          isTimeLimitExceeded(order.createdAt!, order.returnDeadline) ? <AlertMessage /> : <ReturnOrderDialogBTN orderId={order.id} />
                                          :
                                          <OrderStatusBadge status={order.returnRequestStatus} />
                                      }
                                  </Table.Cell>
                              </Table.Row>
                          )
                      })}
                  </Table.Body>
              </Table.Root>
          </Center>
    </>
  )
}

export default MyPurchasesOrderTable
