import MainTitle from "@/app/puplicComponents/MainTitle"
import SizeTable from "./SizeTable"
import SizeForm from "./SizeForm"
import prisma from "@/prisma/client"

const page = async () => {
  const sizes = await prisma.size.findMany()
  return (
    <>
      <MainTitle title="Sizes" />
      <SizeTable sizes={sizes} />
      <SizeForm />
    </>
  )
}

export default page
