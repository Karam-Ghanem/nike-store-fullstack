import ChangeReturnRequestDialog from "./ChangeReturnRequestDialog"
import OrderStatusBadge from "@/app/myProfile/myOrders/[id]/OrderStatusBadge"
import { Center, Table } from "@chakra-ui/react"
import ShowProductTableBTN from "@/app/myProfile/myOrders/[id]/ShowProductTableBTN"
import { ReturnRequest } from "./page"
const ReturnRequestTableOnLargeDevices = ({ returnRequests }: { returnRequests :ReturnRequest[]}) => {
  return (
    <>
          <Center >
              < Table.Root size="sm" showColumnBorder maxW={1000}>
                  <Table.Header>
                      <Table.Row>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Order</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>User Name</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}> User Email</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Requsted At</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Reason</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Show Products</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Request Status</Table.ColumnHeader>
                      </Table.Row>
                  </Table.Header>
                  <Table.Body>
                      {returnRequests&&returnRequests.map((request, index) => (
                          <Table.Row key={request.id}>
                              <Table.Cell color={'#7008e7'} textAlign={'center'}>{index + 1}</Table.Cell>
                              <Table.Cell color={'#7008e7'} textAlign={'center'}>{request.user.name}</Table.Cell>
                              <Table.Cell color={'#7008e7'} textAlign={'center'}>{request.user.email}</Table.Cell>
                              <Table.Cell color={'#7008e7'} textAlign={'center'}>
                                  {request.createdAt
                                      ? new Date(request.createdAt).toLocaleDateString('en-GB')
                                      : ""}
                              </Table.Cell>
                              <Table.Cell color={'#7008e7'} textAlign={'center'}>
                                  {request.returnReason}
                              </Table.Cell>
                              <Table.Cell textAlign={'center'}>
                                  <ShowProductTableBTN orderId={request.orderId} />
                              </Table.Cell>
                              <Table.Cell textAlign={'center'}>
                                  {(request.requestStatus == 'APPROVED' || request.requestStatus == 'REJECTED') && <OrderStatusBadge status={request.requestStatus} />}
                                  {request.requestStatus == 'PENDING' && <ChangeReturnRequestDialog returnRequestId={request.id} requestStatus={request.requestStatus} />}
                              </Table.Cell>
                          </Table.Row>
                      ))}
                  </Table.Body>
              </Table.Root>
          </Center>
    </>
  )
}

export default ReturnRequestTableOnLargeDevices
