import { Box, SimpleGrid, Span } from "@chakra-ui/react"
import Image from "next/image"

const IntroductionSection = () => {
  return (
    <>
          <SimpleGrid columns={{ base: 1, sm: 1, md: 1, lg: 2 }} gap="40px" padding={2} paddingY={{ lg: '50px' }}  >
              {/* section 1  */}
              <Box>
                  {/* title */}
                  <Box textAlign={{ base: 'center', lg: 'start' }} fontSize={{ base: '20px', sm: "25px", md: '27px', lg: '35px', xl: '40px' }} fontWeight={'bold'} marginBottom={2}>
                      Nike <Span className="lg:block">Collection</Span>
                  </Box>
                  {/* Text */}
                  <Box className="shadow-2xl " padding={5} bgImage={'url(/LandingPage/landingPageBg.png)'} bgSize={'cover'} fontSize={{ base: '12px', sm: '15px', md: '17px', xl: '20px' }} >
                      Discover the latest Nike Collection now available in our store!
                      Whether you are looking for high-performance sneakers,
                      we have everything you need to elevate your sporty style .
                      Stand out with modern designs and premium quality that deliver comfort and sophistication with every step.
                      Shop now and enjoy an unmatched shopping experience with exclusive discounts and fast shipping!
                  </Box>
              </Box>
              {/* section 2  */}
              <Box position={'relative'} className="hidden lg:block">
                  <Box position={'absolute'} zIndex={2} >
                      <Image src={'/LandingPage/landingPagShoese.png'} loading="eager" width={300} height={300} alt="shoes" style={{ width: "100%", height: "auto" }} />
                  </Box>
                  <Box position={'absolute'} right={20} zIndex={1}  >
                      <Image src={'/LandingPage/landingPageBg.png'} width={400} height={400} style={{ width: "auto", height: "auto" }} alt="bg" />
                  </Box>
              </Box>
          </SimpleGrid>
    </>
  )
}

export default IntroductionSection
