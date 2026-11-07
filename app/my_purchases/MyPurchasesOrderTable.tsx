'use client'
import { Center, Table } from "@chakra-ui/react"
import ShowOrderItemBTN from "../myProfile/myOrders/[id]/ShowOrderItemBTN"
import { Order } from "@prisma/client"

const MyPurchasesOrderTable = ({orders}:{orders:Order[]}) => {
  return (
    <>
          <Center >
              < Table.Root size="sm" showColumnBorder maxW={800}>
                  <Table.Header>
                      <Table.Row>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Order</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Added At</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Show Products</Table.ColumnHeader>
                      </Table.Row>
                  </Table.Header>
                  <Table.Body>
                      {orders!.map((order, index) => (
                          <Table.Row key={order.id}>
                              <Table.Cell color={'#7008e7'} textAlign={'center'}>{index + 1}</Table.Cell>
                              <Table.Cell color={'#7008e7'} textAlign={'center'}>
                                  {order.createdAt
                                      ? new Date(order.createdAt).toLocaleDateString('en-GB')
                                      : ""}
                              </Table.Cell>
                              <Table.Cell textAlign={'center'}>
                                  <ShowOrderItemBTN orderId={order.id} />
                              </Table.Cell>
                          </Table.Row>
                      ))}
                  </Table.Body>
              </Table.Root>
          </Center>
    </>
  )
}

export default MyPurchasesOrderTable
