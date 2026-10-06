import { Box, Button, Flex, Span } from "@chakra-ui/react";
import { SimpleGrid } from "@chakra-ui/react"
import Image from "next/image";
import MainTitle from "./puplicComponents/MainTitle";
import { Card, Text } from "@chakra-ui/react"
import Link from "next/link";
import { FaHeart } from "react-icons/fa"; 

export default function Home() {
  const productList = [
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
  return (
    <Box>
      {/* Nike Collection */}
      <SimpleGrid columns={{ base: 1, sm: 1, md: 1, lg: 2 }} gap="40px" marginBottom={20} padding={2} paddingY={{ lg: '50px' }}  >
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
            <Image src={'/LandingPage/landingPagShoese.png'} width={400} height={400} alt="shoes" />
          </Box>
          <Box position={'absolute'} right={20} zIndex={1}  >
            <Image src={'/LandingPage/landingPageBg.png'} width={400} height={400} alt="bg" />
          </Box>
        </Box>
      </SimpleGrid>
      {/* **************************************************************************************************************************** */}
      {/* Products  */}
      <Box marginBottom={20}>
        <MainTitle title="products" />
        <Button bg={'#6c14d0'} marginBottom={16}>Show All Products </Button>
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }} gap={10} >
          {productList.map((product) => (
            <Card.Root key={product.id} maxW="sm" overflow="hidden" bg={'#f6f6f6'}>
              <Image
                src={product.image}
                alt="Green double couch with wooden legs"
                width={250}
                height={200}
              />
              <Card.Body gap="2">
                <Card.Title>{product.name}</Card.Title>
                <Card.Description>
                  {product.description}
                </Card.Description>
                <Text textStyle="2xl" fontWeight="medium" letterSpacing="tight" mt="2">
                  {product.price}
                </Text>
              </Card.Body>
              <Card.Footer gap="20">
                <Button variant="solid" bg={'#6c14d0'}>Buy now</Button>
                <Link href={''} ><FaHeart color="#6c14d0" /></Link>
              </Card.Footer>
            </Card.Root>
          ))}

        </SimpleGrid>
      </Box>
      {/******************************************************************************************************************************* */}
      {/* About Us  */}
      <Box marginBlock={100}>
        <MainTitle title="About Us" />
        <Flex  justify={'center'}>
          <Box fontWeight={'600'} className=" shadow-2xl border-b-blue-600 shadow-indigo-500/50" padding={6} maxW={600} >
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

      </Box>
      {/******************************************************************************************************************************* */}

    </Box>


  );
}
