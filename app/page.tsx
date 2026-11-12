'use client'
import { Box } from "@chakra-ui/react";
import { BiSupport } from "react-icons/bi";
import { MdRotateLeft } from "react-icons/md";
import { TbTruckDelivery } from "react-icons/tb";
import IntroductionSection from "./puplicComponents/IntroductionSection";
import MainTitle from "./puplicComponents/MainTitle";
import ProductsGrid from "./puplicComponents/ProductsGrid";
import ReviewsGrid from "./puplicComponents/ReviewsGrid";
import ServicesSection from "./puplicComponents/ServicesSection";
import TextSectionAbout from "./puplicComponents/TextSectionAbout";
export default function Home() {

  return (
    // <Box className="Nike Collection">
    <>
      <IntroductionSection />
      <Box className="Product Section">
        <MainTitle title="products" />
        <ProductsGrid isInLandingPage ={true}/>
      </Box>
      <Box className="About Us Section">
        <MainTitle title="About Us" />
        <TextSectionAbout />
      </Box>
      <Box className="Reviews Section">
        <MainTitle title="Reviews" />
        <Box>
          <ReviewsGrid />
        </Box>
      </Box>
      <Box className="Our Services Section ">
        <MainTitle title="our services" />
        <ServicesSection />
      </Box>
    </>

    // </Box>
  );
}


export const productList = [
  {
    id: 1,
    name: "Nike Air Max 270",
    price: "$150",
    image: "/LandingPage/landingPagShoese.png",
    description: "Features Nike's biggest heel Air unit yet for a super-soft ride that feels as impossible as it looks."
  },
  {
    id: 2,
    name: "Nike Air Force 1 '07",
    price: "$115",
    image: "/LandingPage/landingPagShoese.png",
    description: "The radiance lives on in the classic basketball sneaker that puts a fresh spin on clean leather finishes."
  },
  {
    id: 3,
    name: "Nike Dunk Low Retro",
    price: "$115",
    image: "/LandingPage/landingPagShoese.png",
    description: "Created for the hardwood but taken to the streets, returning with crisp overlays and original team colors."
  },
  {
    id: 4,
    name: "Nike Pegasus 40",
    price: "$130",
    image: "/LandingPage/landingPagShoese.png",
    description: "A springy ride for any run, featuring familiar personalized comfort and enhanced midfoot support."
  },
  {
    id: 5,
    name: "Nike VaporMax Plus",
    price: "$210",
    image: "/LandingPage/landingPagShoese.png",
    description: "Nods to the 1998 Air Max Plus with floating cage technology and revolutionary VaporMax Air cushioning."
  },
  {
    id: 6,
    name: "Nike Metcon 9",
    price: "$150",
    image: "/LandingPage/landingPagShoese.png",
    description: "The gold standard for cross-training, upgraded with a larger Hyperlift plate and rubber rope wrap."
  },
  {
    id: 7,
    name: "Nike Blazer Mid '77",
    price: "$105",
    image: "/LandingPage/landingPagShoese.png",
    description: "Styled for the '70s, loved in the '80s, and classic in the '90s. Delivers a timeless vintage design."
  },
  {
    id: 8,
    name: "Nike Invincible 3",
    price: "$180",
    image: "/LandingPage/landingPagShoese.png",
    description: "Maximum cushioning to support every mile, featuring thick Nike ZoomX foam for high-level stability."
  },
  {
    id: 9,
    name: "Nike Air Zoom Alphafly",
    price: "$285",
    image: "/LandingPage/landingPagShoese.png",
    description: "Engineered for peak marathon performance with Dual Zoom Air pods and a full-length carbon fiber plate."
  }
];





export const featureList = [
  {
    id: 1,
    title: "Fast Delivery",
    icon: <TbTruckDelivery color="#ffa500" />,
    description: "Your Nike shoes arrive swiftly within 24 hours locally!"
  },
  {
    id: 2,
    title: "10 Days Replacement",
    icon: <MdRotateLeft color="#ffa500" />,
    description: "Easy exchanges, no hassle your satisfaction guaranteed!"
  },
  {
    id: 3,
    title: "24 x 7 Support",
    icon: <BiSupport color="#ffa500" />,
    description: "24/7 customer care instant help anytime!"
  }
];