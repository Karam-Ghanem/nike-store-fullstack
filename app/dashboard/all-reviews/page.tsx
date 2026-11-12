'use client'
import FilterByComponent from "@/app/puplicComponents/FilterByComponent"
import MainTitle from "@/app/puplicComponents/MainTitle"
import ReviewsGrid from "@/app/puplicComponents/ReviewsGrid"
import { Center, Flex } from "@chakra-ui/react"

const DahsBoardReviewsPage = () => {

  return (
    <>
    <MainTitle title="all reviews"/>
      <Center marginBottom={10}>
        <FilterByComponent filterationBy="show" />
      </Center>

    <ReviewsGrid/>
    </>
  )
}

export default DahsBoardReviewsPage
