'use client'
import { Button, CloseButton, Dialog, Portal, Spinner } from "@chakra-ui/react"
import { RequestStatus } from "@prisma/client"
import ChangeReturnRequestStatus from "./ChangeReturnRequestStatus"
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import axios from "axios"

const ChangeReturnRequestDialog = ({ returnRequestId,requestStatus  }: { returnRequestId:number, requestStatus :RequestStatus}) => {
    const [newReturnRequestStatus, setReturnRequestStatus] = useState<RequestStatus>(requestStatus)

    const changeReturnrequest = (async (data: { returnRequestId: number, requestStatus: RequestStatus })=>{
        const {returnRequestId,requestStatus} = data
        await axios.patch(`/api/returnRequest/${returnRequestId}`,{requestStatus})
    })

    const queryClient = useQueryClient()
    const { mutate: ChangeReturnrequest, isPending: changingReturnrequestIsPending } = useMutation({
        mutationFn:changeReturnrequest,
        onSuccess:()=>{
            toast.success('Changing Return Request Successfully !')
            queryClient.invalidateQueries({queryKey:['return-request']})
        },
        onError:()=>{
            toast.error("Failed To Change Return Request ")
        }
    })
  return (
    <>
          <Dialog.Root >
              <Dialog.Trigger asChild>
                  <Button  color={'white'} size="xs" bg={requestStatus== 'PENDING' ? 'orange' : requestStatus=='REJECTED' ? 'red': 'green'}>
                      {requestStatus}
                  </Button>
              </Dialog.Trigger>
              <Portal>
                  <Dialog.Backdrop />
                  <Dialog.Positioner>
                      <Dialog.Content>
                          <Dialog.Header>
                              <Dialog.Title>Change Request Status</Dialog.Title>
                          </Dialog.Header>
                          <Dialog.Body>
                              <ChangeReturnRequestStatus requestStatus={requestStatus} setReturnRequestStatus={(returnRequestStatus) => setReturnRequestStatus(returnRequestStatus)}/>
                          </Dialog.Body>
                          <Dialog.Footer>
                              <Dialog.ActionTrigger asChild>
                                  <Button variant="outline">Cancel</Button>
                              </Dialog.ActionTrigger>
                              <Button
                               bg={newReturnRequestStatus&&newReturnRequestStatus == 'PENDING' ? 'orange' : newReturnRequestStatus =='APPROVED' ? 'green':'red' }
                               onClick={()=>{
                                   const requestStatus = newReturnRequestStatus
                                   ChangeReturnrequest({ returnRequestId, requestStatus })
                               }}
                               >
                                  {changingReturnrequestIsPending ? 'Changing...':'Change' }
                                  {changingReturnrequestIsPending&&<Spinner size={'md'}/>}
                                </Button>
                          </Dialog.Footer>
                          <Dialog.CloseTrigger asChild>
                              <CloseButton size="sm" />
                          </Dialog.CloseTrigger>
                      </Dialog.Content>
                  </Dialog.Positioner>
              </Portal>
          </Dialog.Root>
    </>
  )
}

export default ChangeReturnRequestDialog
