// 'use client'
// import { Button, Flex, HStack, Table, Text } from "@chakra-ui/react"
// import { coupon } from "@prisma/client"
// import axios from "axios"
// import EditDialog from "./EditDialog"
// import { useRouter } from "next/navigation"
// import MainTitle from "@/app/puplicComponents/MainTitle"

// const CouponTable = ({ coupons }: { coupons :coupon[]}) => {
//     const router = useRouter()
//     if (coupons.length < 1) return <MainTitle title="no coupons to show" />
//   return (
//     <>
//     <Flex justify={'center'}>
//               <Table.Root size="sm" interactive>
//                   <Table.Header>
//                       <Table.Row>
//                           <Table.ColumnHeader textAlign={'center'} fontSize={30} bg={'#f6f6f6'} color={'#6c14d0'} padding={4}> Coupon</Table.ColumnHeader>
//                       </Table.Row>
//                   </Table.Header>
//                   <Table.Body>
//                       {coupons.map((coupon:coupon) => (
//                           <Table.Row key={coupon.id}>
//                               <Table.Cell textAlign={'center'} color={'#a800b7'}>
//                                 <HStack justifyContent={'space-between'}>
//                                     <Text>
//                                         <EditDialog coupon={coupon}/>
//                                     </Text>
//                                     <Text>{coupon.couponValue}</Text>
//                                       <Text><Button size={'xs'} bg={'red'} color={'white'} _hover={{ color: "red", bg: "white" }} onClick={async () => { await axios.delete(`/api/coupon/${coupon.id}`); router.refresh() }}>Delete</Button></Text>
//                                 </HStack>
//                                 </Table.Cell>
//                           </Table.Row>
//                       ))}
//                   </Table.Body>
//               </Table.Root>
//     </Flex>
//     </>
//   )
// }

// export default CouponTable
