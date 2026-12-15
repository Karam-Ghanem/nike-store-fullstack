import { Table } from "@chakra-ui/react"
import { OrderItemInterface } from "../page"
import Image from "next/image"

const OrderItemsTable = ({ orderItems }: { orderItems :OrderItemInterface[]}) => {


    return (
    <>
          <Table.Root size="sm">
              <Table.Header>
                  <Table.Row>
                      <Table.ColumnHeader fontWeight={'bold'} >Image</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'}>Product</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'}>Category</Table.ColumnHeader>
                      <Table.ColumnHeader fontWeight={'bold'}>Gender</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'}>Size</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'} >Price</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Quantity</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Total Price</Table.ColumnHeader>
                  </Table.Row>
              </Table.Header>
              <Table.Body>
                  {orderItems?.map((orderItem) => {
                      const { category,gender,image,name} = orderItem.product!
                      const {size:{value}} = orderItem.productStock!
                      const {quantity,priceAtPurchase} = orderItem
                    return(
                        (
                            <Table.Row key={orderItem.id}>
                                <Table.Cell>
                                    <Image alt="product img" width={50} height={50} src={image}></Image>
                                </Table.Cell>
                                <Table.Cell color={'#6b13d0'}>{name}</Table.Cell>
                                <Table.Cell color={'#6b13d0'}>{category}</Table.Cell>
                                <Table.Cell color={'#6b13d0'}>{gender}</Table.Cell>
                                <Table.Cell color={'#6b13d0'}>{value}</Table.Cell>
                                <Table.Cell color={'#6b13d0'}>{priceAtPurchase} $</Table.Cell>
                                <Table.Cell color={'#6b13d0'} textAlign={'center'}>{quantity}</Table.Cell>
                                <Table.Cell color={'#6b13d0'} textAlign={'center'}>{priceAtPurchase *quantity} $</Table.Cell>
                            </Table.Row>
                        )
                    )
                  })}
              </Table.Body>
          </Table.Root>
    </>
  )
}
export default OrderItemsTable
