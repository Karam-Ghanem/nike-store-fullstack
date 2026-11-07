import { Button } from "@chakra-ui/react"
import Link from "next/link"

const ShowOrderItemBTN = ({ orderId }: { orderId :number}) => {
  return (
    <>
          <Link  href={`/myProfile/myOrders/${orderId}`}><Button  size={'xs'} bg={'#7008e7'} color={'white'} _hover={{ bg: '#a800b7', color: 'white' }}>products</Button></Link>
    </>
  )
}

export default ShowOrderItemBTN
