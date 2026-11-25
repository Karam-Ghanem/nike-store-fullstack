'use client'
import { Button, Spinner } from "@chakra-ui/react"
import { Category } from "@prisma/client"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useParams, useRouter } from "next/navigation"
import toast from "react-hot-toast"

const SubmitDiscountBTN = ({ percent, setPercentError, setCategoryError, selectedCategory, selectedPercent }: { percent: number, setPercentError: (error: string) => void, setCategoryError: (error: string) => void, selectedCategory: Category, selectedPercent:number }) => {


  const {id} = useParams()

  const applySingleDiscount = (async (data: { discountType: string, discountPercentage: number, productId:number})=>{
    await axios.post(`/api/discounts/`,data)
  })
  const applyCategoryDiscount = (async (data: { discountType: string, discountPercentage: number, category:Category})=>{
    await axios.post(`/api/discounts/`,data)
  })
  const router = useRouter()

  const queryClient = useQueryClient()

  const { mutate: ApplyCategoryDiscount,isPending:applyCategoryDiscountIsPending } = useMutation({
    mutationFn: applyCategoryDiscount,
    onSuccess:()=>{
      toast.success('Apply Category Discount Successfully!')
      
      queryClient.invalidateQueries({queryKey:['discounts']})
      router.push('/dashboard/discounts-log')
      
    },
    onError:()=>{
      toast.error('Failed To Apply Category Discount ')
    }
  })


  const { mutate: ApplySingleDiscount, isPending: applySingleDiscountIsPending } = useMutation({
    mutationFn:applySingleDiscount,
    onSuccess:()=>{
      toast.success('Apply Single Discount Successfully!')
      queryClient.invalidateQueries({queryKey:['discounts']})
      router.push('/dashboard/discounts-log')
    },
    onError:()=>{
      toast.error('Failed To Apply Single Discount ')
    }
  })



  return (
    <>
      <Button
        marginTop={5}
        size={'sm'}
        bg={'#6c14d0'}
        color={'white'}
        _hover={{ color: 'white', bg: '#a800b7' }}
        onClick={() => {
          const invalidPercentValue = percent < 1 || percent > 100 || !percent
          const invalidCategoryValue = !Object.values(Category).includes(selectedCategory)&&!id
          if (invalidPercentValue) {
            setPercentError('Percent Must Be Between 1 & 100')
          }
          if (invalidCategoryValue) {
            setCategoryError('Please Select One Category')
          }
          else {
            if (invalidCategoryValue) setPercentError('')
            else if (invalidPercentValue) setCategoryError('')
            else {
              setPercentError('')
              setCategoryError('')
              if(id){
                ApplySingleDiscount({ discountType: 'singleDiscount', discountPercentage: selectedPercent, productId: Number(id) })
              }
              else{
                ApplyCategoryDiscount({ discountType: `category`, discountPercentage: selectedPercent, category: selectedCategory })
                
              }
            }
          }
        }}
      >
        {(applyCategoryDiscountIsPending || applySingleDiscountIsPending) ? "Applying..." :"Apply" }
        {(applyCategoryDiscountIsPending || applySingleDiscountIsPending)&&<Spinner size={'md'}/>}
        {/* {thisDiscountProcessHasApplyedBefore &&'exist'} */}
      </Button>
    </>
  )
}

export default SubmitDiscountBTN
