import { Flex, Text } from "@chakra-ui/react"

const OldPrice = ({oldPrice,price}:{oldPrice:number,price:number}) => {
  return (
    <>
          <Flex align="baseline" gap="2.5" mt="2">
              <Text
                  fontSize="md"
                  color="gray.400"
                  textDecoration="line-through"
                  fontWeight="medium"
              >
                  {oldPrice} $
              </Text>
              <Text
                  textStyle="2xl"
                  fontWeight="extrabold"
                  color="green.500"
                  letterSpacing="tight"
                  className="animate-bounce"
              >
                  {price} $
              </Text>
          </Flex>
    </>
  )
}

export default OldPrice
