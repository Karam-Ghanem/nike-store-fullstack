'use client'
import { Button } from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"

const CompletePaymentProcessBTN = ({orderId}:{orderId:number}) => {

  const router = useRouter()
  const queryClient = useQueryClient()

  const completePaymentProcess = (async(data:{orderId:number,status:string})=>{
    const {orderId,status} = data
    axios.patch(`/api/order/${orderId}`, {status})
  })
  const { mutate: CompletePaymentProcess } = useMutation({
    mutationFn:completePaymentProcess,
    onSuccess:()=>{
      toast.success('🎉 Payment Successful!')
      queryClient.invalidateQueries({queryKey:['order']})
      router.push('/myProfile/myOrders')

    },
    onError:()=>{
      toast.error('❌ Payment Failed!')
    }
  })
  return (
    <>
      <Button onClick={()=>{
        
        CompletePaymentProcess({orderId,status:'PAID'})
      }}>
        Confirm
      </Button>
    </>
  )
}

export default CompletePaymentProcessBTN
