'use client'
import { Box, Center, Text, VStack } from "@chakra-ui/react"
import DiscountPercentInput from "./[id]/DiscountPercentInput";
import SubmitSingleDiscountBTN from "./[id]/SubmitDiscountBTN";
import { useState } from "react";
import SelectCategoryToApplyDiscount from "./SelectCategoryToApplyDiscount";
import { Category } from "@prisma/client";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Discount } from "../discounts-log/DiscountsLogPageComponent";

export enum DiscountType{
  category,
  singleDiscount,
}


const DiscountForm = ({ DiscountT }: { DiscountT: DiscountType }) => {

  const [percent, setPercent] = useState<number>(0)
  const [percentError, setPercentError] = useState('')
  const [categoryError, setCategoryError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<Category>()


  const { data: discounts } = useQuery<Discount[]>({
    queryKey: ['discounts'],
    queryFn: async () => await axios.get('/api/discounts').then(res => res.data)
  })



  const thisDiscountProcessHasApplyedBefore = discounts?.find(discount => discount.category === selectedCategory)



  return (
    <>
      <Center>
        <VStack className="bg-linear-65 from-purple-300 to-pink-300" width={800} padding={10} alignItems={'start'}>
          {DiscountT == DiscountType.category && <SelectCategoryToApplyDiscount setSelectedCategory={(selectedCategory) => setSelectedCategory(selectedCategory)} />}
          {categoryError && <Text color={'red'} fontSize={16}>{categoryError}</Text>}
          <DiscountPercentInput percent={percent} setPercent={(percent) => setPercent(percent)} />
          {percentError && <Text color={'red'} fontSize={16}>{percentError}</Text>}
          {!thisDiscountProcessHasApplyedBefore ?
            <SubmitSingleDiscountBTN
              selectedPercent={percent}
              selectedCategory={selectedCategory!}
              setCategoryError={(error) => setCategoryError(error)}
              setPercentError={(error) => setPercentError(error)}
              percent={percent} />
            :
            <Box bg={'green'} padding={2} borderRadius={10} width={'100%'} textAlign={'center'} color={'white'} >
              A discount has previously been applied to this category
            </Box>
             }

        </VStack>
      </Center>
    </>
  )
}

export default DiscountForm
