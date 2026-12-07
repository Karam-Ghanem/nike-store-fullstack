import { Button } from "@chakra-ui/react"
import Link from "next/link"

const GoToSingleDiscountBTN = ({ productId, isDiscounted }: { productId: number, isDiscounted :boolean}) => {
  return (
    <>
    {!isDiscounted&&
              <Link href={`/dashboard/discounts/${productId}`}>
                  <Button
                      bg={'green'}
                      color={'white'}
                      _hover={{ bg: 'white', color: 'green', fontWeight: 'bold' }}>
                      Discount
                  </Button>
              </Link>}

    </>
  )
}

export default GoToSingleDiscountBTN
