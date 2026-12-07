'use client'
import { useQuery } from "@tanstack/react-query"
import OldPrice from "./OldPrice"
import PriceAfterCoupon from "./PriceAfterCoupon"
import PriceAfterDiscount from "./PriceAfterDiscount"
import axios from "axios"
import { $Enums, coupon } from "@prisma/client"
import { Product } from "../products/ProductsData"
import { SkeletonText } from "@chakra-ui/react"

export interface USER{
  name: string | null;
  id: string;
  email: string | null;
  emailVerified: Date | null;
  image: string | null;
  role: $Enums.Role;
  activeCouponId: number | null;
  isUsedCoupon: boolean | null;
  activeCoupon:coupon|null;
  ownedCoupons:coupon[];
}


export const getPriceAfterCoupon = (currentUser: USER,oldPrice:number) => {
  const isUsedCoupon = currentUser && currentUser?.isUsedCoupon ? true : false
  const discountedPercentage = isUsedCoupon && currentUser && currentUser.activeCoupon?.discountedPercentage || 0

  const priceAfterCoupon = oldPrice - (oldPrice * (discountedPercentage) / 100)

  return priceAfterCoupon
}



const PriceComponent = ({product}:{product:Product}) => {
  const { data: currentUser,isLoading } = useQuery<USER>({
        queryKey: ['user'],
        queryFn: async () => await axios.get(`/api/users/currentUser`).then(res => res.data)
    })





  if(isLoading)
    return <SkeletonText/>

  return (

    <>
          {currentUser?.isUsedCoupon 
              ?
        <PriceAfterCoupon priceAfterCoupon={getPriceAfterCoupon(currentUser,product.price)} />
              :
              product.isDiscounted
                  ?
                  <OldPrice oldPrice={product.oldPrice} price={product.price} />
                  :
                  <PriceAfterDiscount productPrice={product.price} />

          }
    </>
  )
}

export default PriceComponent
