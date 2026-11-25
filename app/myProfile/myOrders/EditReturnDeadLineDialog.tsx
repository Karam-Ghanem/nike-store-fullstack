"use client"
import { Button, Dialog, Field, Input, Portal, Spinner, Stack } from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"

const EditReturnDeadLineDialog = ({ currentOrdeReturnDeadline, orderId }: { currentOrdeReturnDeadline: number, orderId: number}) => {
    const [newReturnDeadLine, setNewReturnDeadLine] = useState<number>(currentOrdeReturnDeadline||0)
    const editCurrentOrderReturnDeadLine = (async (data: { newReturnDeadLine: number ,orderId:number})=>{
        const {orderId,newReturnDeadLine} = data
        await axios.patch(`/api/order/${orderId}/?return-dead-line=true`, { newReturnDeadLine })
    })
    const queryClient = useQueryClient()
    const { mutate: EditCurrentOrderReturnDeadLine, isPending: editingCurrentOrderReturnDeadLineIsPending } = useMutation({
        mutationFn:editCurrentOrderReturnDeadLine,
        onSuccess:()=>{
            toast.success('Eddited Return Dead Line Successfully!')
            queryClient.invalidateQueries({queryKey:['order']})
        },
        onError:()=>{
            toast.error('Failed To Edit Return Dead Line')
        }
    })





  return (
    <>
          <Dialog.Root >
              <Dialog.Trigger asChild>
                  <Button bg={'orange'} color={'white'} size={'xs'} fontSize={'bold'}>
                      {currentOrdeReturnDeadline ?? ''}{currentOrdeReturnDeadline && (currentOrdeReturnDeadline > 1 ? ' Days' : ' Day')}
                    </Button>
              </Dialog.Trigger>
              <Portal>
                  <Dialog.Backdrop />
                  <Dialog.Positioner>
                      <Dialog.Content>
                          <Dialog.Header>
                              <Dialog.Title>Edit Return Dead Line</Dialog.Title>
                          </Dialog.Header>
                          <Dialog.Body pb="4">
                              <Stack gap="4">
                                  <Field.Root>
                                      <Input defaultValue={currentOrdeReturnDeadline??undefined} onInput={(newReturnDeadLine) => setNewReturnDeadLine(parseInt(newReturnDeadLine.currentTarget.value))} type="number" placeholder="New Dead Line" />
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
                                      onClick={() => {
                                         EditCurrentOrderReturnDeadLine({ newReturnDeadLine, orderId })
                                      }}
                                  >
                                      {editingCurrentOrderReturnDeadLineIsPending  ? 'Saving...' : 'Save'}
                                      {editingCurrentOrderReturnDeadLineIsPending  && <Spinner size={'md'} />}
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
export default EditReturnDeadLineDialog
