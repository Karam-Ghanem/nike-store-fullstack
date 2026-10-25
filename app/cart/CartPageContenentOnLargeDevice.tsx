import CartTable from "./CartTable"
import { Box, Flex } from "@chakra-ui/react";
import { Cart } from "./page";
import TotalAndCoupon from "./TotalAndCoupon";
const CartPageContenentOnLargeDevice = ({ productsCart }: {productsCart:Cart[]}) => {
  return (
    <>
          <Flex gap={10} flexDir={{ md: 'column', lg: 'row' }}>
              <Box className="Cart Table" width={{ md: '100%', lg: '3/4' }} >
                  <CartTable productsCart={productsCart} />
              </Box>
              <Flex className="Total + Coupon" width={{ md: '100%', lg: '1/3' }} flexDirection={{ md: 'row', lg: 'column' }} gap={10} justifyContent={'space-between'} alignItems={'center'} >
                  <TotalAndCoupon productsCart={productsCart}/>
              </Flex>
          </Flex>
    </>
  )
}

export default CartPageContenentOnLargeDevice
