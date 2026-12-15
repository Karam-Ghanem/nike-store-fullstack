import { Box } from "@chakra-ui/react";
import IntroductionSection from "./puplicComponents/IntroductionSection";
import MainTitle from "./puplicComponents/MainTitle";
import ProductsGrid from "./puplicComponents/ProductsGrid";
import ReviewsGrid from "./puplicComponents/ReviewsGrid";
import ServicesSection from "./puplicComponents/ServicesSection";
import TextSectionAbout from "./puplicComponents/TextSectionAbout";
import { Suspense } from "react";
import ProductGridSkeleton from "./products/ProductGridSkeleton";
import TableSkeleton from "./puplicComponents/TableSkeleton";
export default function Home() {

  return (
    <>
      <IntroductionSection />
      <Box className="Product Section">
        <MainTitle title="products" homePage={true} />
        <Suspense fallback={<ProductGridSkeleton skeletonCount={4} />}>
          <ProductsGrid  isInLandingPage={true} />

        </Suspense>
      </Box>
      <Box className="About Us Section">
        <MainTitle title="About Us" homePage={true} />
        <TextSectionAbout />
      </Box>
      <Box className="Reviews Section">
        <MainTitle title="Reviews" homePage={true} />
        <Box>
          <Suspense fallback={<TableSkeleton title="reviews"/>}>
            <ReviewsGrid />
          </Suspense>

        </Box>
      </Box>
      <Box className="Our Services Section ">
        <MainTitle title="our services" homePage={true} />
        <ServicesSection />
      </Box>
    </>

  );
}





