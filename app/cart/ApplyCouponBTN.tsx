'use client'
import { Button, Spinner, Text } from "@chakra-ui/react"
import { coupon, Role } from "@prisma/client"
import { useMutation, useQuery } from "@tanstack/react-query"
import axios from "axios"
import toast from "react-hot-toast"

interface User {
    name: string | null;
    id: string;
    image: string | null;
    role: Role;
    email: string | null;
    emailVerified: Date | null;
    isUsedCoupon: boolean | null;
    usedCoupons:coupon[]
}
const ApplyCouponBTN = ({ enteredCouponValue }: { enteredCouponValue :string}) => {
    const { data: coupons } = useQuery<coupon[]>({
        queryKey: ['coupons'],
        queryFn: () => axios.get('/api/coupon').then(res => res.data),
        staleTime: 0
    })
    const isCorrectCoupoValue = (enteredCouponValue: string)=>{
        if (coupons && coupons.find(coupon => coupon.couponValue == enteredCouponValue))
            return true
        return false
    }
    const { data: currentUser } = useQuery<User>({
        queryKey: ['user'],
        queryFn: async () => await axios.get(`/api/users/currentUser`).then(res => res.data)
    })

    const thiCouponHasusedBefore = currentUser?.usedCoupons.find(usedCoupon => usedCoupon.couponValue == enteredCouponValue)


    const applyCoupon = (async (couponValue:string)=>{
        await axios.patch(`/api/products/coupon`, { couponValue })
    })

    const { mutate: ApplyCoupon,isPending:applyingCouponIsPending } = useMutation({
        mutationFn:applyCoupon,
        onSuccess:()=>{
            toast.success('Applying Coupon Succsessfuly ')
        },
        onError:()=>{
            toast.error('Failed To Apply Coupon')
        }
    })
    return (
        <>
            {thiCouponHasusedBefore ?
            <Text color={'red'}>
                Used Before
            </Text> :
             <Button
                size={{ base: 'xs', md: 'md' }}
                bg={'#ba1e9a'}
                _hover={{ bg: '#7008e7' }}
                disabled={!isCorrectCoupoValue(enteredCouponValue) || (currentUser && !!currentUser!.isUsedCoupon)}
                onClick={() => {
                    const couponValue = enteredCouponValue
                    ApplyCoupon(couponValue)
                }}
            >
                {applyingCouponIsPending ? 'Applying...' : 'Apply'}
                {applyingCouponIsPending && <Spinner size={'md'} />}

            </Button>}

        </>
    )
}

export default ApplyCouponBTN
