import { Box} from "@chakra-ui/react";
import { Cart } from "./page";
import CouponBox from "./CouponBox";
import TotalBox from "./TotalBox";
const TotalAndCoupon = ({ productsCart }: { productsCart :Cart[]}) => {
  return (
    <>
          <Box className="Total" marginY={{base:10,md:0}}>
              <TotalBox productsCart={productsCart}/>
          </Box>
          <Box className="Coupon">
            <CouponBox/>
          </Box>
    </>
  )
}

export default TotalAndCoupon
