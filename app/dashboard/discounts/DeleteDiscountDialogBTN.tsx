'use client'
import { Button, CloseButton, Dialog, Portal, Spinner, Text } from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import toast from "react-hot-toast"
import { FaTrash } from "react-icons/fa"

const DeleteDiscountDialogBTN = ({ discountProcessId }: { discountProcessId :number}) => {
    const queryClient = useQueryClient()
    const removeDiscountProcess = (async (discountProcessId: number) => await axios.delete(`/api/discounts/${discountProcessId}`))

    const { mutate: RemoeDiscountProcess, isPending: removingDiscountProcessIsPending } = useMutation({

        mutationFn: removeDiscountProcess,
        onSuccess: () => {
            toast.success('Discount Process Deleted Successfully !')
            queryClient.invalidateQueries({ queryKey: ['discounts'] })
        },
        onError: () => {
            toast.error('Failed To Delete Discount Process')
        }
    })

  return (
    <>
          <Dialog.Root>
              <Dialog.Trigger asChild>
                  <Button bg={'white'} color={'red'} _hover={{ bg: 'red', color: '#f3f1f1' }}>
                      {removingDiscountProcessIsPending ? 'Deleting...' : <FaTrash />}
                      {removingDiscountProcessIsPending && <Spinner size={'md'} />}
                  </Button>
              </Dialog.Trigger>
              <Portal>
                  <Dialog.Backdrop />
                  <Dialog.Positioner>
                      <Dialog.Content>
                          <Dialog.Header>
                              <Dialog.Title>Delete Discount Process</Dialog.Title>
                          </Dialog.Header>
                          <Dialog.Body>
                              <Text>Are You Sure To Delete This Discount Process ?</Text>
                          </Dialog.Body>
                          <Dialog.Footer>
                              <Dialog.ActionTrigger asChild>
                                  <Button variant="outline">Cancel</Button>
                              </Dialog.ActionTrigger>

                              <Dialog.ActionTrigger asChild>
                                  <Button
                                      bg={'red'}
                                      color={'white'}
                                      onClick={() => RemoeDiscountProcess(discountProcessId)}
                                  >
                                      Delete
                                  </Button>

                              </Dialog.ActionTrigger>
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

export default DeleteDiscountDialogBTN
