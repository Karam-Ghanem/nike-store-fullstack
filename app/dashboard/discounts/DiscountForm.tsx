'use client'
import { Box, Center, Text, VStack } from "@chakra-ui/react"
import DiscountPercentInput from "./[id]/DiscountPercentInput"
import SubmitSingleDiscountBTN from "./[id]/SubmitDiscountBTN"
import { useState } from "react"
import SelectCategoryToApplyDiscount from "./SelectCategoryToApplyDiscount"
import { Category } from "@prisma/client"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { Discount } from "../discounts-log/DiscountsLogPageComponent"

export enum DiscountType {
  category,
  singleDiscount,
}

const DISCOUNT_FORM_GRADIENT = "linear-gradient(65deg, #d8b4fe 0%, #e9d5ff 50%, #f9a8d4 100%)"
const INNER_PANEL_GRADIENT = "linear-gradient(135deg, rgba(108, 20, 208, 0.14) 0%, rgba(168, 85, 247, 0.12) 55%, rgba(236, 72, 153, 0.14) 100%)"

const DiscountForm = ({ DiscountT }: { DiscountT: DiscountType }) => {
  const [percent, setPercent] = useState<number>(0)
  const [percentError, setPercentError] = useState('')
  const [categoryError, setCategoryError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<Category>()

  const { data: discounts } = useQuery<Discount[]>({
    queryKey: ['discounts'],
    queryFn: async () => await axios.get('/api/discounts').then(res => res.data),
  })

  const thisDiscountProcessHasApplyedBefore = discounts?.find(
    discount => discount.category === selectedCategory
  )

  return (
    <Center w="full" px={{ base: 3, sm: 6 }} my={{ base: 6, md: 10 }}>
      <VStack
        w="full"
        maxW="800px"
        style={{ background: DISCOUNT_FORM_GRADIENT }}
        rounded="2xl"
        borderWidth="1px"
        borderColor="purple.200"
        p={{ base: 5, sm: 8, md: 10 }}
        gap={5}
        alignItems="stretch"
        shadow="md"
        transition="all 0.25s ease"
        _hover={{ borderColor: "purple.300", shadow: "lg" }}
      >
        <Box
          style={{ background: INNER_PANEL_GRADIENT }}
          borderWidth="1px"
          borderColor="purple.300/60"
          rounded="xl"
          p={{ base: 4, sm: 6 }}
          shadow="inner"
        >
          <VStack gap={4} alignItems="stretch">
            {DiscountT === DiscountType.category && (
              <SelectCategoryToApplyDiscount
                setSelectedCategory={(selectedCategory) => setSelectedCategory(selectedCategory)}
              />
            )}

            {categoryError && (
              <Box
                px={3}
                py={2}
                rounded="lg"
                bg="red.50"
                borderWidth="1px"
                borderColor="red.200"
              >
                <Text color="red.600" fontSize="sm" fontWeight="medium">
                  {categoryError}
                </Text>
              </Box>
            )}

            <DiscountPercentInput
              percent={percent}
              setPercent={(percent) => setPercent(percent)}
            />

            {percentError && (
              <Box
                px={3}
                py={2}
                rounded="lg"
                bg="red.50"
                borderWidth="1px"
                borderColor="red.200"
              >
                <Text color="red.600" fontSize="sm" fontWeight="medium">
                  {percentError}
                </Text>
              </Box>
            )}
          </VStack>
        </Box>

        {!thisDiscountProcessHasApplyedBefore ? (
          <SubmitSingleDiscountBTN
            selectedPercent={percent}
            selectedCategory={selectedCategory!}
            setCategoryError={(error) => setCategoryError(error)}
            setPercentError={(error) => setPercentError(error)}
            percent={percent}
          />
        ) : (
          <Box
            bg="emerald.600"
            p={3.5}
            rounded="xl"
            w="full"
            textAlign="center"
            color="white"
            fontWeight="semibold"
            fontSize="sm"
            shadow="xs"
          >
            A discount has previously been applied to this category
          </Box>
        )}
      </VStack>
    </Center>
  )
}

export default DiscountForm
