import { Badge } from "@chakra-ui/react"

// type OrderStatus = "PENDING" | "PAID" | "NOT CONFIRM" ;

const OrderStatusBadge = ({ status }: { status: string }) => {

    const StatusMapping: Record<string,{label:string,color:string}> = {
        "PENDING": { label:"PENDING",color:"orange"},
        "PAID":{label:'PAID',color:'green'},
        "NOT CONFIRM": { label:'NOT CONFIRM',color:'red'}
    }

  return (
    <>
    <Badge color={StatusMapping[status].color}>
        {StatusMapping[status].label}
    </Badge>
    </>
  )
}

export default OrderStatusBadge
