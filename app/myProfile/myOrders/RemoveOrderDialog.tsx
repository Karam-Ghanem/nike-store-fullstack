'use client'
import { FaTrash } from "react-icons/fa"
import { Button, CloseButton, Dialog, Portal, Spinner, Text } from "@chakra-ui/react"
import axios from "axios"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { usePathname } from "next/navigation"
const RemoveOrderDialog = ({ orderId }: { orderId: number }) => {


  const queryClient = useQueryClient()
  const removeOrder = (async (orderId: number) => await axios.delete(`/api/order/${orderId}`))

  const {mutate:Removeorder,isPending:removingOrderIsPending} = useMutation({

    mutationFn:removeOrder,
    onSuccess:()=>{
      toast.success('Order Deleted Successfully !')
      queryClient.invalidateQueries({queryKey:['order']})
    },
    onError:()=>{
      toast.error('Failed To Delete Order')
    }
  })
  const pathName = usePathname()
  const isDashboard = pathName.includes('dashboard')
  if(isDashboard) return null
  return (
    <>

      <Dialog.Root>
        <Dialog.Trigger asChild>
          <Button disabled={removingOrderIsPending} bg={'white'} color={'red'} _hover={{ bg: 'red', color: '#f3f1f1' }}>
            {removingOrderIsPending ? 'Deleting...' : <FaTrash />}
            {removingOrderIsPending&&<Spinner size={'md'}/>}
          </Button>
        </Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title>Delete Order</Dialog.Title>
              </Dialog.Header>
              <Dialog.Body>
                <Text>Are You Sure To Delete This Order ?</Text>
              </Dialog.Body>
              <Dialog.Footer>
                <Dialog.ActionTrigger asChild>
                  <Button variant="outline">Cancel</Button>
                </Dialog.ActionTrigger>

                <Dialog.ActionTrigger asChild>
                <Button
                  bg={'red'}
                  color={'white'}
                  onClick={()=>Removeorder(orderId)}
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

export default RemoveOrderDialog
