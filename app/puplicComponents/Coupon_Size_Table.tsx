
'use client'
import { Button, Flex, HStack, Table, Text } from "@chakra-ui/react"
import { coupon, size } from "@prisma/client"
import axios from "axios"
import { useRouter } from "next/navigation"
import MainTitle from "@/app/puplicComponents/MainTitle"
import EditDialog from "./EditDialog"


type DataType = "size" | "coupon";

type Items<T extends DataType> = T extends "size" ? size : coupon


interface Props<T extends DataType>{
    type:T,
    items:Items<T>[]
}


const Coupon_Size_Table = <T extends DataType>({type,items}:Props<T>) => {    
    const router = useRouter()

    if (items.length < 1) return <MainTitle title={`no ${type=="coupon"? 'coupons': 'sizes'} to show`} />

  return (
    <>
          <Flex justify={'center'}>
              <Table.Root size="sm" interactive>
                  <Table.Header>
                      <Table.Row>
                          <Table.ColumnHeader textAlign={'center'} fontSize={30} bg={'#f6f6f6'} color={'#6c14d0'} padding={4}> {type == "coupon" ? 'coupons' : 'sizes'}</Table.ColumnHeader>
                      </Table.Row>
                  </Table.Header>
                  <Table.Body>
                      {items.map((item) => (
                          <Table.Row key={item.id}>
                              <Table.Cell textAlign={'center'} color={'#a800b7'}>
                                  <HStack justifyContent={'space-between'}>
                                      <Text>
                                          <EditDialog item={item} type={type}/>
                                      </Text>
                                      <Text>{type==="coupon" ? (item as coupon).couponValue : (item as size).value}</Text>
                                      <Text>
                                        <Button
                                         size={'xs'}
                                          bg={'red'}
                                           color={'white'}
                                            _hover={{ color: "red", bg: "white" }}
                                             onClick=
                                             {async () => {
                                                if(type=='coupon'){
                                                    await axios.delete(`/api/coupon/${(item as coupon).id}`);
                                                }
                                                else if(type=='size'){
                                                    await axios.delete(`/api/sizes/${(item as size).id}`);

                                                }
                                                 router.refresh()
                                            }}>Delete</Button></Text>
                                  </HStack>
                              </Table.Cell>
                          </Table.Row>
                      ))}
                  </Table.Body>
              </Table.Root>
          </Flex>
    </>
  )
}

export default Coupon_Size_Table
