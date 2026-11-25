import { Table } from "@chakra-ui/react"
import { product } from "@prisma/client"
import Image from "next/image"

const DiscountedProductsTable = ({ discountedProducts }: { discountedProducts :product[]}) => {
  return (
    <>
          <Table.Root size="sm">
              <Table.Header>
                  <Table.Row>
                      <Table.ColumnHeader fontWeight={'bold'} >Image</Table.ColumnHeader>
                      <Table.ColumnHeader fontWeight={'bold'}>Product</Table.ColumnHeader>
                      <Table.ColumnHeader fontWeight={'bold'}>Category</Table.ColumnHeader>
                      <Table.ColumnHeader fontWeight={'bold'}>Gender</Table.ColumnHeader>
                      <Table.ColumnHeader fontWeight={'bold'} >Price</Table.ColumnHeader>
                  </Table.Row>
              </Table.Header>
              <Table.Body>
                  {discountedProducts.map((discountedProduct) => {
                      const { category, gender, image, name ,price} = discountedProduct
                      return (
                          (
                              <Table.Row key={discountedProduct.id}>
                                  <Table.Cell>
                                      <Image alt="product img" width={50} height={50} src={image}></Image>
                                  </Table.Cell>
                                  <Table.Cell color={'#6b13d0'}>{name}</Table.Cell>
                                  <Table.Cell color={'#6b13d0'}>{category}</Table.Cell>
                                  <Table.Cell color={'#6b13d0'}>{gender}</Table.Cell>
                                  <Table.Cell color={'#6b13d0'}>{price} $</Table.Cell>
                              </Table.Row>
                          )
                      )
                  })}
              </Table.Body>
          </Table.Root>
    </>
  )
}

export default DiscountedProductsTable
