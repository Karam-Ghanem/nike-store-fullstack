import { Avatar, Card, SimpleGrid } from "@chakra-ui/react"
// import { reviewList } from "../page"

const ReviewsGrid = () => {
  return (
    <>
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }} gap={10} >
              {reviewList?.map((review) => (
                  <Card.Root key={review.id} maxW="sm" >
                      <Card.Body gap="2" className="bg-linear-65 from-purple-300 to-pink-300 " borderRadius={10} color={'#777'}>
                          <Avatar.Root size="lg">
                              <Avatar.Image src={review.image} />
                              <Avatar.Fallback name="Review" />
                          </Avatar.Root>
                          <Card.Title mt="2" color={'black'}>{review.name}</Card.Title>
                          <Card.Description>
                              {review.description}
                          </Card.Description>
                      </Card.Body>
                  </Card.Root>
              ))}

          </SimpleGrid>
    </>
  )
}

export default ReviewsGrid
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