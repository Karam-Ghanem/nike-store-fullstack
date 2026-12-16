"use client"
import { Button, Dialog, Field, Input, Portal, Spinner, Stack } from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useRef } from "react"
import toast from "react-hot-toast"
const ReturnOrderDialogBTN = ({ orderId }:{ orderId: number}) => {
  const ref = useRef<HTMLInputElement | null>(null)

  const addReturnRequest = (async (data: { orderId:number, returnReason:string })=>{
    await axios.post('/api/returnRequest/',data)
  })

  const queryClient=useQueryClient()

  const { mutate: AddReturnRequest ,isPending:addingReturnRequestIsPending} = useMutation({
    mutationFn:addReturnRequest,
    onSuccess:()=>{
      toast.success('Requseted Successfully!')
      queryClient.invalidateQueries({ queryKey: ['my-purchases']})
    },
    onError:()=>{
      toast.error('Failed To Send Returnning Request')
    }
  })
  return (
    <>
      <Dialog.Root initialFocusEl={() => ref.current}>
        <Dialog.Trigger asChild>
          <Button bg={'orange'} color={'white'} _hover={{ color: 'orange', bg: 'white' }} size={'xs'}>
            Return
          </Button>
        </Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title>Product Return Request</Dialog.Title>
              </Dialog.Header>
              <Dialog.Body pb="4">
                <Stack gap="4">
                  <Field.Root>
                    <Field.Label>Please enter the reason for return</Field.Label>
                    <Input ref={ref} placeholder="Reason For Return" />
                  </Field.Root>
                </Stack>
              </Dialog.Body>
              <Dialog.Footer>
                <Dialog.ActionTrigger asChild>
                  <Button variant="outline">Cancel</Button>
                </Dialog.ActionTrigger>
                <Dialog.ActionTrigger asChild>
                  <Button
                    bg={'orange'}
                    color={'white'}
                    _hover={{ color: 'orange', bg: 'white' }}
                    disabled={addingReturnRequestIsPending}
                    onClick={() => {
                      const returnReason = ref.current?.value.trim() || ""
                      AddReturnRequest({ orderId, returnReason })
                    }}
                  >
                    {addingReturnRequestIsPending ? 'Sending...' : 'Send'}
                    {addingReturnRequestIsPending && <Spinner size={'md'} />}

                  </Button>
                </Dialog.ActionTrigger>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </>
  )
}

export default ReturnOrderDialogBTN
