import { Button, Spinner } from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import toast from "react-hot-toast"

const RemoveFromCartBTN = ({ productCartId }: { productCartId:number}) => {

  const removeFromCart = (async (cartId: number) => await axios.delete('/api/cart/' + cartId))

  const queryClient = useQueryClient()

  const { mutate: RemoveFromCart, isPending: removingFromCartIsPending } = useMutation({
    mutationFn: removeFromCart,
    onSuccess: () => {
      toast.success("Removed From Cart Successfully!")
      queryClient.invalidateQueries({ queryKey: ['products'], refetchType: 'active' });
      queryClient.invalidateQueries({ queryKey: ['cart'], refetchType: 'active' });
    },
    onError: () => {
      toast.error('Failed to Remove From Cart')
    }
  })



  return (
    <>
          <Button
          size={{base:'xs',md:'md'}}
          color={{ base: 'white', md: 'red' }}
          bg={{ base: 'red', md: '#f3f1f1' }}
          _hover={{ color: '#f3f1f1', bg: 'red' }}
          onClick={() => {RemoveFromCart(productCartId)}}>
        {removingFromCartIsPending ? "Removing..." : "Remove"}
        {removingFromCartIsPending && <Spinner size='md' />}
      </Button>    
        </>
  )
}

export default RemoveFromCartBTN
