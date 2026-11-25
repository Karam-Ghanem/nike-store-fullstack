'use client'
import { Table } from "@chakra-ui/react"
import { OrderInterface } from "./myOrders/page"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { Favorite } from "../favorite/page"
import { Cart } from "../cart/page"
import Image from "next/image"
import { useSession } from "next-auth/react"

const MyProfilePublicTable = ({ tableName }: { tableName: string}) => {

    const {data:session} = useSession()
    const { data: orders } = useQuery<OrderInterface[]>({
        queryKey: ['order'],
        queryFn: async () => await axios.get('/api/order').then(res => res.data)
    })
    const currentOrders: OrderInterface[] = orders?.filter(order=>order.user.email==session?.user?.email)||[]
    const { data: favoriteProducts } = useQuery<Favorite[]>({
        queryKey: ['favorite'],
        queryFn: () => axios.get('/api/favorite').then(res => res.data),
        staleTime: 1000 * 60,
        retry: 3,
    })
    const { data: productsCart  } = useQuery<Cart[]>({
        queryKey: ['cart'],
        queryFn: () => axios.get('/api/cart').then(res => res.data),
        staleTime: 0
    })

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
                  {tableName == 'favorites' && favoriteProducts?.map((favorite: Favorite) =>{
                    return(
                        <Table.Row key={favorite.id}>
                            <Table.Cell><Image src={favorite.favoriteProduct.image} width={40} height={40} alt="product img" /></Table.Cell>
                            <Table.Cell>{favorite.favoriteProduct.name}</Table.Cell>
                            <Table.Cell >{favorite.favoriteProduct.price} $</Table.Cell>
                        </Table.Row>
                    )
                  }
                  )}
                  {tableName == 'carts' && productsCart?.map((productCart: Cart) =>{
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
