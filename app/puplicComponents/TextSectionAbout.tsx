import { Box, Flex } from "@chakra-ui/react"

const TextSectionAbout = () => {
  return (
    <>
          <Flex justify={'center'}>
              <Box lineHeight={1.6} fontWeight={{ base: 'light', sm: 'light' }} fontSize={{ base: 10, sm: 12, md: 15, lg: 18 }} className=" shadow-2xl border-b-blue-600 shadow-indigo-500/50" padding={6} maxW={600} >
                  Welcome to Nike Store, your premier destination for authentic Nike footwear in Lattakia,
                  Syria. Established in 2024, we are committed to bringing you the latest and most stylish Nike sneakers for men and women,
                  all 100% genuine and backed by quality assurance. At Nike Store, we pride ourselves on fast and reliable service,
                  offering 24-hour shipping within Syria and international delivery within one week.
                  Whether you are looking for performance running shoes, trendy lifestyle sneakers,
                  or durable training footwear, we have got you covered.
                  Our mission is to provide an exceptional shopping experience with top-tier customer support.
                  Thank you for choosing Nike Store—step into style and comfort with us!
              </Box>
          </Flex>
    </>
  )
}

export default TextSectionAbout
