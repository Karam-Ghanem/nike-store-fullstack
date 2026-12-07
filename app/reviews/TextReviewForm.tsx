'use client'
import { Box, Button, Center, Spinner, Text } from "@chakra-ui/react"
import { Textarea } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import z from 'zod'
import TextError from "../puplicComponents/TextError"
import axios from "axios"
import { reviewSchema } from "../api/review/route"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { $Enums, review } from "@prisma/client"

export type ReviewType = z.infer<typeof reviewSchema>

interface User{
    image: string | null;
    id: string;
    role: $Enums.Role;
    name: string | null;
    email: string | null;
    emailVerified: Date | null;
    isUsedCoupon: boolean | null;
    review:review
}
const TextReviewForm = () => {

    const { data: currentuser } = useQuery<User>({
        queryKey:['user'],
        queryFn:async()=>await axios.get(`/api/users/currentUser`).then(res=>res.data)
    })

    const userHaveReview =(currentuser&& currentuser?.review?.id )? true : false


    const { register, handleSubmit, reset, formState: { errors } } = useForm<ReviewType>({ resolver: zodResolver(reviewSchema) })

    const addTextReview = (async(textReview:string)=>{
        await axios.post('/api/review/', { textReview })
    })

    const queryClient = useQueryClient()
    
    const { mutate: AddTextReview,isPending:addingTextReviewisPending } = useMutation({
        mutationFn:addTextReview,
        onSuccess:()=>{
            toast.success('Text Review Added Successfully !')
            queryClient.invalidateQueries({ queryKey: ['review']})
            queryClient.invalidateQueries({ queryKey: ['user']})
        },
        onError:()=>{
            toast.error('Failed To Add Review')
        }
    })

  return (
    <>
          <Center className="review form" marginTop={20}>
              <Box width={800} className="bg-linear-65 from-purple-300 to-pink-300 " padding={20}>
                  <form onSubmit={handleSubmit(async (data) => {
                      const { textReview } = data
                      AddTextReview(textReview)
                      reset()
                  })}>
                      <Center marginBottom={10}><Text fontSize={25} color={'#6c14d0'} fontWeight={'bold'}>Add Your Review</Text></Center>

                      <Textarea {...register('textReview')} bg={'white'} border={'3px solid white'} placeholder="Enter Your Review" />

                      <TextError>{errors.textReview?.message}</TextError>
                      {!userHaveReview && 
                      <Button
                          disabled={userHaveReview}
                          type="submit"
                          marginTop={5}
                          bg={'#7008e7'}
                          color={'white'}
                          _hover={{ bg: '#a800b7', color: 'white' }}
                      >
                          {addingTextReviewisPending ? "Sending..." : "Send"}
                          {addingTextReviewisPending && <Spinner size={'md'} />}
                      </Button>
                      }


                  </form>
              </Box>

          </Center>
    </>
  )
}

export default TextReviewForm
