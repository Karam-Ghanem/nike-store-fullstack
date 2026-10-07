import { Avatar, Card, SimpleGrid } from "@chakra-ui/react"
import { reviewList } from "../page"

const ReviewsGrid = () => {
  return (
    <>
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }} gap={10} >
              {reviewList.map((review) => (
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
