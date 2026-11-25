'use client'
import { Box } from "@chakra-ui/react";
import IntroductionSection from "./puplicComponents/IntroductionSection";
import MainTitle from "./puplicComponents/MainTitle";
import ProductsGrid from "./puplicComponents/ProductsGrid";
import ReviewsGrid from "./puplicComponents/ReviewsGrid";
import ServicesSection from "./puplicComponents/ServicesSection";
import TextSectionAbout from "./puplicComponents/TextSectionAbout";
export default function Home() {

  return (
    <>
      <IntroductionSection />
      <Box className="Product Section">
        <MainTitle title="products" homePage={true} />
        <ProductsGrid isInLandingPage ={true}/>
      </Box>
      <Box className="About Us Section">
        <MainTitle title="About Us" homePage={true} />
        <TextSectionAbout />
      </Box>
      <Box className="Reviews Section">
        <MainTitle title="Reviews" homePage={true} />
        <Box>
          <ReviewsGrid />
        </Box>
      </Box>
      <Box className="Our Services Section ">
        <MainTitle title="our services" homePage={true} />
        <ServicesSection />
      </Box>
    </>

  );
}





