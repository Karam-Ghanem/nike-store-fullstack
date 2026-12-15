import type { Metadata } from "next"
import MainTitle from "@/app/puplicComponents/MainTitle"
import ProductsGrid from "@/app/puplicComponents/ProductsGrid"
import DiscountOnCategory from "./DiscountOnCategory"
import { Box, Separator } from "@chakra-ui/react"
import SeconaryTitle from "./SeconaryTitle"
import PublicController from "@/app/puplicComponents/PuplicController"
import { Suspense } from "react"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"
import { getServerSession } from "next-auth"
import authOptions from "@/app/auth/authOptions"
import { isAdmin } from "@/app/user/helperMethod"
import { Role } from "@prisma/client"
import ProductGridSkeleton from "@/app/products/ProductGridSkeleton"
import { getPageSize } from "@/app/helperMethod"

export const metadata: Metadata = {
  title: "Discounts",
}

const DiscountsPage = async () => {
  const session = await getServerSession(authOptions)
  if (!session)
    return <MainTitle title="Sign in required" />

  if (!isAdmin(session.user.role as Role))
    return <MainTitle title="un authorized" />

  const pageSize = await getPageSize('Products')


  return (
    <>
      <Suspense fallback={<TableSkeleton title="Discounts" />}>
        <MainTitle title="Discounts" />
        <DiscountOnCategory />
        <Box marginY={100}>
          <Separator size={'lg'} />
        </Box>
        <SeconaryTitle title="Single Product Discount" />
        <PublicController firstFilterationBy="category" secondFilterationBy="gender" />
        <Suspense fallback={<ProductGridSkeleton skeletonCount={4} />}>
          <ProductsGrid pageSize={pageSize}/>
        </Suspense>
      </Suspense>
    </>
  )
}

export default DiscountsPage