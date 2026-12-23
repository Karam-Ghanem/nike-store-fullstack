'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import ArchiveTable from "./ArchiveTable"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"
import { product } from "@prisma/client"
import { useSearchParams } from "next/navigation"

const ArchivePageComponent = ({ initialArchive }: { initialArchive: product[]}) => {

  const searchParams = useSearchParams()
  const page = searchParams.get('page')||"1"

    const { data: archivedProducts, isLoading } = useQuery<product[]>({
      queryKey: ['archive', initialArchive, page],
        queryFn: async () => await axios.get(`/api/products/archive/?page=${page}`).then(res => res.data),
        initialData:initialArchive
    })



  if (isLoading) return <TableSkeleton title="archive" />
    if (archivedProducts && archivedProducts.length < 1) return <MainTitle title="no archive to show" />
  return (
    <>
        <ArchiveTable arcivedProducts={archivedProducts!} />
    </>
  )
}

export default ArchivePageComponent
