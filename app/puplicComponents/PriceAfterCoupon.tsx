import { Text } from "@chakra-ui/react"

const PriceAfterCoupon = ({ priceAfterCoupon }: { priceAfterCoupon :number}) => {
  return (
    <>
          <Text
              textStyle="2xl"
              fontWeight="extrabold"
              color="purple.600"
              letterSpacing="tight"
              mt="2"
              className="animate-bounce"
          >
              {priceAfterCoupon} $
          </Text>
    </>
  )
}

export default PriceAfterCoupon
