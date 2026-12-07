'use client'
import Coupon_Size_Table from "@/app/puplicComponents/Coupon_Size_Table"
import MainTitle from "@/app/puplicComponents/MainTitle"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import SmallTableSkeleton from "@/app/puplicComponents/SmallTableSkeleton"
import { size } from "@prisma/client"


const SizespageComponent = ({ initialSizes }: { initialSizes :size[]}) => {

    const { data: sizes, isLoading } = useQuery({
        queryKey: ['sizes'],
        queryFn: async () => await axios.get('/api/sizes').then(res => res.data),
        staleTime: 0,
        initialData: initialSizes
    })

    if (isLoading) return <SmallTableSkeleton title="sizes" />
    if(sizes&&sizes.length<1) return <MainTitle title="no sizes to show"/>

  return (
    <>
          {<MainTitle title="Sizes" />}
          <Coupon_Size_Table type="size" items={sizes} />
    </>
  )
}

export default SizespageComponent
