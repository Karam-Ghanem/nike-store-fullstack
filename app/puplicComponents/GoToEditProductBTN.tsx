import { Button } from "@chakra-ui/react"
import Link from "next/link"

const GoToEditProductBTN = ({productId}:{productId:number}) => {
  return (
    <>
          <Link href={`/dashboard/edit-product/${productId}`}>
              <Button variant="solid" bg={'#ffc107'}>Edit Product</Button>
          </Link>
    </>
  )
}

export default GoToEditProductBTN
