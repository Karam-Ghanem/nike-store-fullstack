import { Table, Text } from "@chakra-ui/react"
import { OrderInterface } from "./page"
import { useSession } from "next-auth/react"
import RemoveOrderDialog from "./RemoveOrderDialog";
import ShowProductTableBTN from "./[id]/ShowProductTableBTN";
import ContinueToPayBTN from "./[id]/ContinueToPayBTN";
import OrderStatusBadge from "./[id]/OrderStatusBadge";
import EditOrderPhoneNumberDialog from "./[id]/EditOrderPhoneNumberDialog";
import EditOrderDeliveryLocationDialog from "./[id]/EditOrderDeliveryLocationDialog";
import SortingArrows from "@/app/puplicComponents/SortingArrows";
import EditReturnDeadLineDialog from "./EditReturnDeadLineDialog";


const OrderTable = ({ orders, isDashboard }: { orders: OrderInterface[], isDashboard?:boolean, }) => {
    const { data: session } = useSession()

    return (
        <>
            <Table.Root size="sm">
                <Table.Header>
                    <Table.Row>
                        <Table.ColumnHeader fontWeight={'bold'}>User Name</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'}>Phone Number</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'}>Added At</Table.ColumnHeader>
                        <Table.ColumnHeader textAlign={'center'} fontWeight={'bold'} >Text Address</Table.ColumnHeader>
                        <Table.ColumnHeader textAlign={'center'} fontWeight={'bold'} >
                                <SortingArrows>
                                    <Text marginX={2}>Total Amount</Text>
                                </SortingArrows>
                        </Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'} >Show Products </Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'} >Status</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'} display={isDashboard ? 'table-cell' : 'none'} >Return Deadline</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'} display={isDashboard ? 'none' : 'table-cell'}>Continue To Pay</Table.ColumnHeader>
                        <Table.ColumnHeader color={'red'} fontWeight={'bold'} display={isDashboard ? 'none' : 'table-cell'}>Delete</Table.ColumnHeader>
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {orders!.map((order) => {
                        if (!isDashboard && order.user.name !== session?.user?.name) return;
                            return (
                                <Table.Row key={order.id}>
                                    <Table.Cell color={'#6b13d0'}>{order.user.name}</Table.Cell>
                                    <Table.Cell fontSize={{ md: 10, lg: 'sm' }} color={'#6b13d0'}>
                                        {order.status == "PAID" && order.userPhoneNumber || ""}
                                        {order.status != "PAID" &&  
                                        ( isDashboard ? order.userPhoneNumber: <EditOrderPhoneNumberDialog order={order}/>)
                                        }
                                    </Table.Cell>
                                    <Table.Cell color={'#6b13d0'}>
                                        {
                                            order.createdAt
                                                ? new Date(order.createdAt).toLocaleDateString('en-GB')
                                                : ""
                                        }
                                    </Table.Cell>
                                    <Table.Cell textAlign={'center'} color={'#6b13d0'}>
                                        {order.status == "PAID" && order.textAddress}
                                        {order.status != "PAID" &&
                                            (isDashboard ? order.textAddress : <EditOrderDeliveryLocationDialog order={order} />)
                                        }
                                    </Table.Cell>
                                    <Table.Cell textAlign={'center'} color={'#6b13d0'}>{order.totalAmount} $</Table.Cell>
                                    <Table.Cell color={'#6b13d0'}><ShowProductTableBTN orderId={order.id} /> </Table.Cell>
                                    <Table.Cell >
                                        <OrderStatusBadge status={order.status} />
                                    </Table.Cell>
                                    <Table.Cell textAlign={'center'} color={'#6b13d0'} display={isDashboard ? 'table-cell' : 'none'}>



                                        {/* {order.returnDeadline} {order.returnDeadline>1 ? 'Days':'Day'} */}

                                        <EditReturnDeadLineDialog orderId={order.id} currentOrdeReturnDeadline={ order.returnDeadline}/>





                                    </Table.Cell>
                                    <Table.Cell color={'#6b13d0'} display={isDashboard ? 'none' : 'table-cell'}>
                                        {order.status == "PAID" ? <Text color={'green'}>Completed ✅ </Text> : <ContinueToPayBTN order={order} />}
                                    </Table.Cell>
                                    <Table.Cell color={'#6b13d0'} display={isDashboard ? 'none' : 'table-cell'}>
                                        {order.status !== "PAID" && <RemoveOrderDialog orderId={order.id} />}
                                    </Table.Cell>
                                </Table.Row>
                            )
                        }
                    )}
                </Table.Body>
            </Table.Root>
        </>
    )
}

export default OrderTable
