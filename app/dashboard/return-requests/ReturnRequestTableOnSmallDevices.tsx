import {  Box, Card, Span } from "@chakra-ui/react"
import { ReturnRequest } from "./page"
import ShowProductTableBTN from "@/app/myProfile/myOrders/[id]/ShowProductTableBTN"
import ChangeReturnRequestDialog from "./ChangeReturnRequestDialog"
import OrderStatusBadge from "@/app/myProfile/myOrders/[id]/OrderStatusBadge"
const ReturnRequestTableOnSmallDevices = ({ returnRequests }: { returnRequests: ReturnRequest[] }) => {
    return (
        <>
        <Box marginBottom={10}>
                {returnRequests.map((returnRequest, index) => {
                    return (
                        <Card.Root key={returnRequest.id} >
                            <Card.Body gap="2">
                                {index + 1}
                                <Card.Title>{returnRequest.user.name}</Card.Title>
                                <Card.Description>
                                    <Span color={'#6c14d0'}>Requested At :</Span>
                                    <Span color={'#777'}>
                                        {returnRequest.createdAt
                                            ? new Date(returnRequest.createdAt).toLocaleDateString('en-GB')
                                            : ""}
                                    </Span>

                                </Card.Description>
                            </Card.Body>
                            <Card.Footer justifyContent="flex-end">
                                <ShowProductTableBTN orderId={returnRequest.id} />
                                {(returnRequest.requestStatus == 'APPROVED' || returnRequest.requestStatus == 'REJECTED') && <OrderStatusBadge status={returnRequest.requestStatus} />}
                                {returnRequest.requestStatus == 'PENDING' && <ChangeReturnRequestDialog returnRequestId={returnRequest.id} requestStatus={returnRequest.requestStatus} />}
                            </Card.Footer>
                        </Card.Root>
                    )
                })}
        </Box>

        </>
    )
}

export default ReturnRequestTableOnSmallDevices
