import { Button } from "@chakra-ui/react"
import Link from "next/link"
import { OrderInterface } from "../page"

const ContinueToPayBTN = ({order}:{order:OrderInterface}) => {
  return (
    <>
      <Link href={`/cart/checkOut/payment/${order.id}`}>
        <Button disabled={order.status=="PAID"} size={'xs'} bg={'green'} color={'white'} _hover={{ bg: '#a800b7', color: 'white' }}>
        Continue To Pay
    </Button>
    </Link>
    </>
  )
}

export default ContinueToPayBTN
