import { Text } from "@chakra-ui/react"

const PriceAfterDiscount = ({ productPrice}: { productPrice :number}) => {
  return (
    <>
          <Text textStyle="2xl" fontWeight="medium" letterSpacing="tight" mt="2">
              {productPrice.toString() + " $"}
          </Text>
    </>
  )
}

export default PriceAfterDiscount
