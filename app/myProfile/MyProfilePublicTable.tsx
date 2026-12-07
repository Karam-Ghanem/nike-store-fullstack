import { Table } from "@chakra-ui/react"
import { OrderInterface } from "./myOrders/page"
import Image from "next/image"
import { getServerSession } from "next-auth"
import authOptions from "../auth/authOptions"
import { getInitialProductsCart } from "../cart/HelperMethod/helperMethod"
import { getInitialFavoritedProduct } from "../favorite/HelperMethod/helperMethod"
import { getInitialDashboardOrders } from "../dashboard/orders/HelperMethod/helperMethod"

const MyProfilePublicTable = async({ tableName }: { tableName: string}) => {

    const session = await getServerSession(authOptions)

  


    const currentOrders = (await getInitialDashboardOrders()).filter(order => order.userId == session?.user.id)

    const productsCart = await getInitialProductsCart()

    const favoriteProducts = await getInitialFavoritedProduct()


    const orderColumnHeader = ['Added At', 'Total Amount','Status']
    const favoritesColumnHeader = ['Img', 'Product', 'Price']
    const cartsColumnHeader = ['Product', 'Price', 'Size', 'Quantity','Total']


    const columnHeader = tableName == 'myOrders' ? orderColumnHeader : tableName == 'favorites' ? favoritesColumnHeader : tableName == 'carts' ? cartsColumnHeader : []
  return (
    <>
          <Table.Root size="sm" border={'1px solid #eee'} padding={2} >
              <Table.Caption captionSide="top" marginBottom={5} color={'#a800b7'}>
                  {tableName == 'myOrders' ? 'My Orders' : tableName == 'favorites' ? 'My Favorites' : tableName =='carts' ? 'My Carts': ''}
              </Table.Caption>
              <Table.Header>
                  <Table.Row>
                    {columnHeader!.map(columnHeader=>
                        <Table.ColumnHeader color={'#6c14d0'} key={columnHeader}>{columnHeader}</Table.ColumnHeader>
                    )}
                  </Table.Row>
              </Table.Header>
              <Table.Body>
                  {tableName == 'myOrders' && currentOrders?.map((order:OrderInterface)=>{
                      return (
                          <Table.Row key={order.id}>
                              <Table.Cell>{order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-GB') : ''}</Table.Cell>
                              <Table.Cell >{order.totalAmount} $</Table.Cell>
                              <Table.Cell >{order.status}</Table.Cell>
                          </Table.Row>)
                  }
                )}
                  {tableName == 'favorites' && favoriteProducts?.map((favorite) =>{
                    return(
                        <Table.Row key={favorite.id}>
                            <Table.Cell><Image src={favorite.favoriteProduct.image} width={40} height={40} alt="product img" /></Table.Cell>
                            <Table.Cell>{favorite.favoriteProduct.name}</Table.Cell>
                            <Table.Cell >{favorite.favoriteProduct.price} $</Table.Cell>
                        </Table.Row>
                    )
                  }
                  )}
                  {tableName == 'carts' && productsCart?.map((productCart) =>{
                    return(
                        <Table.Row key={productCart.id} fontSize={{base:11,lg:14}}>
                            <Table.Cell>{productCart.productCart.name}</Table.Cell>
                            <Table.Cell >{productCart.productCart.price} $</Table.Cell>
                            <Table.Cell >{productCart.productStock.size.value}</Table.Cell>
                            <Table.Cell >{productCart.productQuantity} </Table.Cell>
                            <Table.Cell >{productCart.productCart.price*productCart.productQuantity} $</Table.Cell>
                        </Table.Row>
                    )
                  }
                  )}
              </Table.Body>
          </Table.Root>
    </>
  )
}

export default MyProfilePublicTable
