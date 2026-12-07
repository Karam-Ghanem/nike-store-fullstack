'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import ArchiveTable from "./ArchiveTable"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import TableSkeleton from "@/app/puplicComponents/TableSkeleton"
import { product } from "@prisma/client"
import Pagenation from "@/app/puplicComponents/Pagination"
import { useSearchParams } from "next/navigation"

const ArchivePageComponent = ({ initialArchive, pageSize }: { initialArchive: product[], pageSize :number}) => {

  const searchParams = useSearchParams()
  const page = searchParams.get('page')||"1"

    const { data: archivedProducts, isLoading } = useQuery<product[]>({
      queryKey: ['archive', initialArchive, page],
        queryFn: async () => await axios.get(`/api/products/archive/?page=${page}`).then(res => res.data),
        initialData:initialArchive
    })

  const { data: archiveCount, isLoading: archiveCountIsLoading } = useQuery<number>({
    queryKey: ['archive-count'],
    queryFn: async () => await axios.get(`/api/products/archive/archiveCount`).then(res => res.data.archiveCount),
    initialData: 0
  })


  if (isLoading || archiveCountIsLoading) return <TableSkeleton title="archive" />
    if (archivedProducts && archivedProducts.length < 1) return <MainTitle title="no archive to show" />
  return (
    <>
        <MainTitle title="archive" />
      <Pagenation itemCount={archiveCount} pageSize={pageSize}/>
        <ArchiveTable arcivedProducts={archivedProducts!} />
    </>
  )
}

export default ArchivePageComponent
