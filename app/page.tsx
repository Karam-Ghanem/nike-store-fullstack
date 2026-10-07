import {  Box, Button, Flex, Span } from "@chakra-ui/react";
import { SimpleGrid } from "@chakra-ui/react"
import Image from "next/image";
import MainTitle from "./puplicComponents/MainTitle";
import { Card, Text } from "@chakra-ui/react"
import Link from "next/link";
import { FaHeart } from "react-icons/fa"; 
import { Avatar } from "@chakra-ui/react"
import { TbTruckDelivery } from "react-icons/tb";
import { MdRotateLeft } from "react-icons/md";
import { BiSupport } from "react-icons/bi";
import IntroductionSection from "./puplicComponents/IntroductionSection";
import ProductsGrid from "./puplicComponents/ProductsGrid";
import TextSectionAbout from "./puplicComponents/TextSectionAbout";
import ReviewsGrid from "./puplicComponents/ReviewsGrid";
import ServicesSection from "./puplicComponents/ServicesSection";
export default function Home() {

  return (
    <Box className="Nike Collection">
      <IntroductionSection/>
      <Box className="Product Section">
        <MainTitle title="products" />
        <ProductsGrid/>
      </Box>
      <Box className="About Us Section">
        <MainTitle title="About Us" />
        <TextSectionAbout/>
      </Box>
      <Box className="Reviews Section">
        <MainTitle title="Reviews" />
        <Box>
          <ReviewsGrid/>
        </Box>
      </Box>
  <Box className="Our Services Section ">
    <MainTitle title="our services"/>
    <ServicesSection/>
  </Box>
    </Box>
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




export const reviewList = [
  {
    id: 1,
    name: "Karam Ghanem",
    image: "/Karam.jpg",
    description: "I ordered the Nike Air Max 270, and they're even better in person! The cushioning is amazing for all-day wear, and the sizing was spot on (I went with my usual size). Shipping was fast, and the packaging was secure. Will definitely buy from this store again!"
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    image: "/Karam.jpg",
    description: "Super comfortable and stylish! I wear my Air Force 1s everywhere now. The order process was smooth and delivery arrived a day earlier than expected."
  },
  {
    id: 3,
    name: "Alex Rivera",
    image: "/Karam.jpg",
    description: "Great quality running shoes. The Pegasus 40 gives awesome arch support for my long runs. Excellent customer service when I asked about sizing!"
  },
  {
    id: 4,
    name: "David Chen",
    image: "/Karam.jpg",
    description: "The Nike Dunk Lows I bought are 100% authentic and look clean with almost any outfit. The delivery was trackable every step of the way."
  },
  {
    id: 5,
    name: "Emma Watson",
    image: "/Karam.jpg",
    description: "Incredible cushioning on the VaporMax Plus! They feel like walking on clouds. Highly recommend this store for genuine Nike sneakers."
  },
  {
    id: 6,
    name: "Omar Al-Mansoor",
    image: "/Karam.jpg",
    description: "Bought the Metcon 9 for my gym workouts. The stability during heavy squats is unmatched. Great prices and hassle-free checkout experience."
  },
  {
    id: 7,
    name: "Jessica Taylor",
    image: "/Karam.jpg",
    description: "Loved the vintage vibe of the Blazer Mid '77. Fits perfectly and required very little break-in time. Will be ordering another color soon!"
  },
  {
    id: 8,
    name: "Michael Brown",
    image: "/Karam.jpg",
    description: "The Invincible 3s helped eliminate my knee pain during marathon training. Premium build quality and fast dispatch. Very satisfied customer!"
  },
  {
    id: 9,
    name: "Sophia Martinez",
    image: "/Karam.jpg",
    description: "Seamless shopping experience from start to finish. The customer support team helped me pick the right size quickly. Top tier store!"
  },
  {
    id: 10,
    name: "Lucas Silva",
    image: "/Karam.jpg",
    description: "Air Zoom Alphafly is a game changer for race day. Unbelievable energy return! Thanks for the authentic product and quick delivery."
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