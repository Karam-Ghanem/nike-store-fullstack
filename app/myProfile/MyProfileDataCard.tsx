'use client'
import { Box, Button, Card, HStack,Image } from "@chakra-ui/react"
import { useSession } from "next-auth/react"
import Link from "next/link"

const MyProfileDataCard = () => {
    const { data: session } = useSession()

  return (
    <>
          <Card.Root border={'none'} flexDirection="row" maxW={{ base: 'sm', sm: 'xl' }} marginLeft={4} bg={{ base: '#eee' ,lg:'white'}}>
              <Image
                  borderRadius={20}
                  marginTop={{base:0,lg:-20}}
                  width={{base:50,lg:250}}
                  height={{ base: 50, lg: 250 }}
                  objectFit="cover"
                  src={session?.user?.image ??undefined}
                  alt={`${session?.user?.name} img`}
              />
              <Box>
                  <Card.Body >
                      <Card.Title mb="2">{session?.user?.name}</Card.Title>
                      <Card.Description>
                          {session?.user?.email}
                      </Card.Description>
                      <HStack mt="4">
                          <Link href={'/myProfile/myOrders'}>
                              <Button size={'sm'} bg={'#6c14d0'} color={'white'} _hover={{ bg: '#a800b7' }}>
                                  My Orders
                              </Button>
                          </Link>
                      </HStack>
                  </Card.Body>
              </Box>
          </Card.Root>
    </>
  )
}

export default MyProfileDataCard
