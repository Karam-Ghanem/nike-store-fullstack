
'use client'
import { Badge, Box, Flex, HStack, SimpleGrid, Skeleton, SkeletonText, Text } from "@chakra-ui/react"
import MainTitle from "./MainTitle"

const ProductFormSkeleton = ({ title }: { title :string}) => {
  return (
    <>
    <MainTitle title={title}/>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={'40px'}>
              <Box className="Section 1">
                  <SkeletonText noOfLines={2} gap="4" />
                  <Skeleton height="200px" marginY={10}/>
              </Box>
              <Box className="Section 2" >
                  <Box className="Sizes And it's Quantity">
                      <HStack gap="4" marginBottom={10}>
                          <Skeleton asChild loading={true}>
                              <Badge>Select</Badge>
                          </Skeleton>

                          <Skeleton loading={true}>
                              <Badge>Select</Badge>
                          </Skeleton>
                          <Skeleton loading={true}>
                              <Badge>Select</Badge>
                          </Skeleton>
                          <Skeleton loading={true}>
                              <Badge>Select</Badge>
                          </Skeleton>
                          <Skeleton loading={true}>
                              <Badge>Select</Badge>
                          </Skeleton>
                      </HStack>
                  </Box>
                  <Box marginBottom={10} className="Description">
                      <SkeletonText noOfLines={3} gap="4" />
                  </Box>
                  <Flex className="Menues">
                      <Box marginRight={4} className="Category Menue">
                          <Skeleton height="6" loading={true}>
                              <Text>Category</Text>
                          </Skeleton>
                      </Box>
                      <Box className="Gender Menue">
                          <Skeleton height="6" loading={true}>
                              <Text>Gender</Text>
                          </Skeleton>
                      </Box>
                  </Flex>
              </Box>
          </SimpleGrid>
          <Skeleton height="6" loading={true}>
              <Text>BTN</Text>
          </Skeleton>
    </>
  )
}

export default ProductFormSkeleton
