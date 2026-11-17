import { Box, Flex, SimpleGrid } from "@chakra-ui/react"
import { featureList } from "../services/servicesData"

const ServicesSection = () => {
  return (
    <>
          <SimpleGrid columns={{ base: 1, sm: 1, md: 2, lg: 3 }} gap={5}>
        {featureList!.map(service => (
                  <Flex key={service.id} flexDir={'column'} textAlign={'center'} alignItems={'center'}>
                      <Box marginBottom={5} fontSize={{ base: 60, sm: 70, md: 60, lg: 90, xl: 100 }}>{service.icon}</Box>
                      <Box fontWeight={'bold'} fontSize={{ base: 20, sm: 20, md: 20, lg: 25, xl: 30 }} marginBottom={2}>{service.title}</Box>
                      <Box color={'#777'} fontSize={{ base: 14, sm: 16, md: 16, lg: 16, xl: 18 }} >{service.description}</Box>
                  </Flex>
              ))}
          </SimpleGrid>
    </>
  )
}

export default ServicesSection
