import {  Card, Flex, Span, Text } from "@chakra-ui/react"
import { ReturnRequest } from "./page"
import ShowProductTableBTN from "@/app/myProfile/myOrders/[id]/ShowProductTableBTN"
import ChangeReturnRequestDialog from "./ChangeReturnRequestDialog"
import OrderStatusBadge from "@/app/myProfile/myOrders/[id]/OrderStatusBadge"
const ReturnRequestTableOnSmallDevices = ({ returnRequests }: { returnRequests: ReturnRequest[] }) => {
    return (
        <>
            {returnRequests.map((returnRequest,index)=>{
                return(
                    <Card.Root key={returnRequest.id}>
                        <Card.Body gap="2">
                            {index+1}
                            <Card.Title>{returnRequest.user.name}</Card.Title>
                            <Card.Description>
                                {/* <Flex> */}
                                    <Span color={'#6c14d0'}>Requested At :</Span>
                                    <Span color={'#777'}>
                                        {returnRequest.createdAt
                                            ? new Date(returnRequest.createdAt).toLocaleDateString('en-GB')
                                            : ""}
                                    </Span>
                                {/* </Flex> */}
                                {/* <Text color={'#777'}>{returnRequest.user.email}</Text> */}
                                {/* <Flex> */}
                                    {/* <Text color={'#6c14d0'}>Return Reason : </Text> */}
                                    {/* <Text color={'#777'}>{returnRequest.returnReason}</Text> */}
                                {/* </Flex> */}
                            </Card.Description>
                        </Card.Body>
                        <Card.Footer justifyContent="flex-end">
                            <ShowProductTableBTN orderId={returnRequest.id}/>
                            {(returnRequest.requestStatus == 'APPROVED' || returnRequest.requestStatus == 'REJECTED') && <OrderStatusBadge status={returnRequest.requestStatus} />}
                            {returnRequest.requestStatus == 'PENDING' && <ChangeReturnRequestDialog returnRequestId={returnRequest.id} requestStatus={returnRequest.requestStatus} />}
                        </Card.Footer>
                    </Card.Root>
                )
            })}
        </>
    )
}

export default ReturnRequestTableOnSmallDevices
