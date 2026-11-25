'use client'
import { Button } from "@chakra-ui/react"
import NextLink from "next/link"
import { usePathname } from "next/navigation"

const ShowProductTableBTN = ({ orderId, discountProcessId }: { orderId?: number, discountProcessId?: number }) => {
  const pathName = usePathname()
  const isReturningRequestpage = pathName.includes('/return-requests')
  const allOrdersPage = pathName.includes('/dashboard/orders')
  const discountsPage = pathName.includes('/dashboard/discounts-log')
  const myOrders = pathName.includes('/myProfile/myOrders')
  const myPurchases = pathName.includes('/my_purchases')
  let link;
  if (isReturningRequestpage) link = `/dashboard/return-requests/${orderId}`
  else if (allOrdersPage) link = `/dashboard/orders/${orderId}`
  else if (discountsPage) link = `/dashboard/discounts-log/${discountProcessId}`
  else if (myOrders) link = `/myProfile/myOrders/${orderId}`
  else if (myPurchases) link =`/my_purchases/${orderId}`
  return (
    <>
      <NextLink
        href={link||''}>
        <Button size={'xs'}
          bg={'#7008e7'}
          color={'white'}
          _hover={{ bg: '#a800b7', color: 'white' }}>
          products
        </Button>
      </NextLink>
    </>
  )
}

export default ShowProductTableBTN
