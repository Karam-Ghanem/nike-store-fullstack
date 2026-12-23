'use client'
import { Box, Center, Flex } from "@chakra-ui/react"
import FilterByComponent from "./FilterByComponent"
import InputSearch from "./InputSearch"
import { usePathname } from "next/navigation"

const PublicController = ({
  firstFilterationBy,
  secondFilterationBy,
}: {
  firstFilterationBy?: string
  secondFilterationBy?: string
}) => {
  const pathName = usePathname()
  const productsPage =
    pathName.includes("products") || pathName.includes("/dashboard/discounts")

  return (
    <Center w="full" px={{ base: 3, sm: 6 }} mb={{ base: 6, md: 8 }}>
      <Box
        w="full"
        maxW="5xl"
        minW={0}
        overflow="hidden"
        bgGradient="to-r"
        gradientFrom="purple.100"
        gradientVia="purple.50"
        gradientTo="pink.100"
        borderWidth="1px"
        borderColor="purple.200"
        rounded={{ base: "2xl", md: "full" }}
        px={{ base: 3.5, sm: 6, md: 7 }}
        py={{ base: 4, md: 3.5 }}
        shadow="md"
        transition="all 0.2s ease"
        _hover={{ borderColor: "purple.300", shadow: "lg" }}
      >
        <Flex
          direction={{ base: "column", md: "row" }}
          align={{ base: "stretch", md: "center" }}
          justify="space-between"
          gap={{ base: 3, md: 4 }}
          w="full"
          minW={0}
        >
          {productsPage && (
            <Box
              flex={{ md: "1.4" }}
              minW={0}
              w="full"
              css={{ "& > *": { width: "100%", maxWidth: "100%" } }}
            >
              <InputSearch />
            </Box>
          )}

          <Flex
            direction={{ base: "column", sm: "row" }}
            align={{ base: "stretch", sm: "center" }}
            gap={{ base: 3, sm: 3 }}
            flexShrink={{ base: 1, md: 0 }}
            minW={0}
            w={{ base: "full", md: "auto" }}
          >
            {firstFilterationBy && (
              <Box
                minW={0}
                w={{ base: "full", sm: "auto" }}
                css={{ "& > *": { width: "100%", maxWidth: "100%" } }}
              >
                <FilterByComponent filterationBy={firstFilterationBy} />
              </Box>
            )}
            {secondFilterationBy && (
              <Box
                minW={0}
                w={{ base: "full", sm: "auto" }}
                css={{ "& > *": { width: "100%", maxWidth: "100%" } }}
              >
                <FilterByComponent filterationBy={secondFilterationBy} />
              </Box>
            )}
          </Flex>
        </Flex>
      </Box>
    </Center>
  )
}

export default PublicController
