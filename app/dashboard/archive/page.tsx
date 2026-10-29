import MainTitle from "@/app/puplicComponents/MainTitle"
import ArchiveTable from "./ArchiveTable"
import prisma from "@/prisma/client"

const Archive = async() => {
    const arcivedProducts = await prisma.product.findMany({
        where:{
            isArchived:true
        }
    })
    if(arcivedProducts.length<1) return <MainTitle title="no archive to show"/>

  return (
      <>
      <MainTitle title="archive"/>
      <ArchiveTable arcivedProducts={arcivedProducts} />
      </>
  )
}

export default Archive
