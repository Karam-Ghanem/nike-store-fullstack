'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import SizeTable from "./SizeTable"
import SizeForm from "./SizeForm"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import SmallTableSkeleton from "@/app/puplicComponents/SmallTableSkeleton"

const SizesPage =  () => {
  const { data: sizes = [], isLoading } = useQuery({
    queryKey: ['cart'],
    queryFn: () => axios.get('/api/sizes').then(res => res.data),
    staleTime: 60 * 100 * 1000
  })

  if (isLoading) return <SmallTableSkeleton title="sizes"/>
  return (
    <>
      {sizes.length > 1 && <MainTitle title="Sizes" />}
      <SizeTable sizes={sizes} />
      <SizeForm />
    </>
  )
}

export default SizesPage
