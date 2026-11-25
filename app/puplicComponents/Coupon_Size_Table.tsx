
'use client'
import { Button, Flex, HStack, Spinner, Table, Text } from "@chakra-ui/react"
import { coupon, size } from "@prisma/client"
import axios from "axios"
import MainTitle from "@/app/puplicComponents/MainTitle"
import EditDialog from "./EditDialog"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { useState } from "react"


type DataType = "size" | "coupon";

type Items<T extends DataType> = T extends "size" ? size : coupon



interface Props<T extends DataType>{
    type:T,
    items:Items<T>[]
}


const Coupon_Size_Table = <T extends DataType>({type,items}:Props<T>) => {    
    const [deletedProductId,setDeletedProductId] = useState(0)
    const deleteCoupon = (async (couponId: number) => await axios.delete(`/api/coupon/${couponId}`))
    const deleteSize = (async (sizeId: number) => await axios.delete(`/api/sizes/${sizeId}`))

    const queryClient = useQueryClient()

    const { mutate: DeleteCoupon, isPending: deletingCouponPending } = useMutation({
        mutationFn: deleteCoupon,
        onSuccess: () => {
            toast.success('Coupon Delete Successfully !')
            queryClient.invalidateQueries({ queryKey: ['coupons'] })
        },
        onError: () => {
            toast.error('Failed To Delete Coupon')
        }

    })


    const { mutate: DeleteSize, isPending: deletingSizePending } = useMutation({
        mutationFn: deleteSize,
        onSuccess: () => {
            toast.success('Size Delete Successfully !')
            queryClient.invalidateQueries({ queryKey: ['sizes'] })
        },
        onError: () => {
            toast.error('Failed To Delete Size')
        }

    })


    if (items.length < 1) return <MainTitle title={`no ${type=="coupon"? 'coupons': 'sizes'} to show`} />
    const deletingInPending = deletingCouponPending || deletingSizePending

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
                                      <Text>
                                          {type === "coupon" ? (item as coupon).couponValue + `  With a ${(item as coupon).discountedPercentage}% discount` : (item as size).value}
                                        </Text>
                                      <Text>
                                        <Button
                                         size={'xs'}
                                          bg={'red'}
                                           color={'white'}
                                            _hover={{ color: "red", bg: "white" }}
                                             onClick=
                                             { () => {
                                                if(type=='coupon'){
                                                    DeleteCoupon((item as coupon).id)
                                                    setDeletedProductId((item as coupon).id)
                                                }
                                                else if(type=='size'){
                                                    DeleteSize((item as size).id)
                                                    setDeletedProductId((item as size).id)
                                                }
                                            }}>
                                              {
                                                  (deletingInPending&&(deletedProductId==item.id))?
                                                      "Deleting...  "
                                                      :
                                                      "Delete"
                                              }
                                              {(deletingInPending&&(deletedProductId==item.id)) && <Spinner size="sm" />}
                                            </Button></Text>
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
