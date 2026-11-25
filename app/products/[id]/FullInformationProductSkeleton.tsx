'use client'
import { Box, Flex, HStack, SimpleGrid, Skeleton, VStack } from "@chakra-ui/react"
const FullInformationProductSkeleton = () => {
  return (
    <>
          <Box className="Full Information">
              <SimpleGrid columns={{ base: 1, md: 2 }} gap={10}>
                  {/* مساحة صورة المنتج بنفس الأبعاد والـ responsive */}
                  <Box className="img">
                      <Skeleton
                          w={{ base: "100%", sm: "400px" }}
                          maxW="400px"
                          h={{ base: "320px", sm: "400px" }}
                          borderRadius="md"
                      />
                  </Box>

                  {/* عمود المعلومات والتفاصيل */}
                  <VStack
                      justifyContent="space-between"
                      alignItems="start"
                      gap={4}
                      w="100%"
                      className="Information"
                  >
                      {/* اسم المنتج */}
                      <Skeleton h="36px" w={{ base: "80%", md: "65%" }} borderRadius="md" />

                      {/* الفئة (Category) والجنس (Gender) والسعر */}
                      <Skeleton h="36px" w="120px" borderRadius="5px" />
                      <Skeleton h="36px" w="90px" borderRadius="5px" />
                      <Skeleton h="36px" w="85px" borderRadius="5px" />

                      {/* الوصف (Description) */}
                      <Skeleton h="44px" w={{ base: "100%", md: "90%" }} borderRadius="5px" />

                      {/* أزرار المقاسات (Stocks / Sizes) */}
                      <HStack gap={3} flexWrap="wrap">
                          <Skeleton h="40px" w="48px" borderRadius="md" />
                          <Skeleton h="40px" w="48px" borderRadius="md" />
                          <Skeleton h="40px" w="48px" borderRadius="md" />
                          <Skeleton h="40px" w="48px" borderRadius="md" />
                      </HStack>

                      {/* اختيار الكمية (Chose Quantity + Input) */}
                      <Flex
                          className="quantities"
                          flexDir={{ base: "column", md: "row" }}
                          alignItems={{ base: "stretch", md: "center" }}
                          gap={{ base: 2, md: 4 }}
                          marginTop={5}
                          w="100%"
                      >
                          <Skeleton h="24px" w="120px" borderRadius="md" />
                          <Skeleton h="40px" w={{ base: "100%", md: "200px" }} borderRadius="md" />
                      </Flex>

                      {/* زر Add To Cart */}
                      <Skeleton h="40px" w="130px" borderRadius="md" marginTop={2} />
                  </VStack>
              </SimpleGrid>
          </Box>
    </>
  )
}

export default FullInformationProductSkeleton
