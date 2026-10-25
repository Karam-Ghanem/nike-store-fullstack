import { Button } from "@chakra-ui/react"
import axios from "axios"
import { useRouter } from "next/navigation"

const RemoveFromCartBTN = ({ productCartId }: { productCartId:number}) => {
    const router = useRouter()
  return (
    <>
          <Button
          size={{base:'xs',md:'md'}}
          color={{ base: 'white', md: 'red' }}
          bg={{ base: 'red', md: '#f3f1f1' }}

              _hover={{ color: '#f3f1f1', bg: 'red' }}
              onClick={async() => {
                  await axios.delete("/api/cart/" + productCartId)
                  router.refresh()
              }}
          >Remove
          </Button>    
        </>
  )
}

export default RemoveFromCartBTN
