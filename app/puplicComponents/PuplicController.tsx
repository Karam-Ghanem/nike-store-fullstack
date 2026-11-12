'use client'
import { Center, Flex, Input } from "@chakra-ui/react"
import FilterByComponent from "./FilterByComponent"

const PublicController = ({ firstFilterationBy, secondFilterationBy }: { firstFilterationBy: string, secondFilterationBy? :string}) => {


  return (
    <>
      <Center marginBottom={20}>
        <Flex flexDir={{ base: 'column', md: 'row' }}
          justifyContent={'space-between'}
          gap={10}
          className="bg-linear-65 from-purple-300 to-pink-300"
          padding={{ base: 5, lg: 10 }}
        >
          <Input placeholder="Search" bg={'white'} />
          <FilterByComponent filterationBy={firstFilterationBy} />
         {secondFilterationBy && <FilterByComponent filterationBy={secondFilterationBy} />}
        </Flex>
      </Center>
    </>
  )
}

export default PublicController
