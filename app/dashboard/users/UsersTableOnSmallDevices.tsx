'use client'
import { Avatar, Badge, Box, Card, Flex, HStack, SimpleGrid, Text } from "@chakra-ui/react"
import { User } from "@prisma/client"
import UserRole from "./UserRole"

const UsersTableOnSmallDevices = ({ users }: { users: User[] }) => {
  return (
    <Box w="full" px={{ base: 2, sm: 4 }} mb={10}>
      <SimpleGrid columns={1} gap={5}>
        {users?.map((user) => (
          <Card.Root
            key={user.id}
            w="full"
            maxW="xl"
            mx="auto"
            overflow="hidden"
            rounded="2xl"
            borderWidth="1px"
            borderColor="purple.200"
            bg="white"
            shadow="sm"
            transition="all 0.25s ease"
            _hover={{
              borderColor: "purple.300",
              shadow: "lg",
              transform: "translateY(-2px)",
            }}
          >
            <Flex
              px={4}
              py={3}
              bgGradient="to-r"
              gradientFrom="purple.100"
              gradientVia="purple.50"
              gradientTo="pink.50"
              borderBottomWidth="1px"
              borderColor="purple.100"
              align="center"
              justify="space-between"
              gap={3}
              flexWrap="wrap"
            >
              <HStack gap={3} minW={0}>
                <Avatar.Root
                  size="lg"
                  shape="rounded"
                  borderWidth="2px"
                  borderColor="purple.300"
                  shadow="xs"
                >
                  <Avatar.Image src={user.image || ""} />
                  <Avatar.Fallback
                    name={user.name || "user img"}
                    bg="#6c14d0"
                    color="white"
                  />
                </Avatar.Root>
                <Box minW={0}>
                  <Card.Title fontSize="md" fontWeight="bold" color="gray.900" lineClamp={1}>
                    {user.name || "User"}
                  </Card.Title>
                  <Text fontSize="xs" color="purple.700" fontWeight="medium">
                    Member
                  </Text>
                </Box>
              </HStack>

              <Badge
                colorPalette="purple"
                variant="subtle"
                rounded="full"
                px={3}
                py={1}
                fontSize="xs"
              >
                {user.role}
              </Badge>
            </Flex>

            <Card.Body p={4}>
              <Box
                p={3}
                rounded="xl"
                bg="purple.50/50"
                borderWidth="1px"
                borderColor="purple.100"
              >
                <Text fontSize="xs" fontWeight="semibold" color="purple.800" mb={1}>
                  Email
                </Text>
                <Card.Description fontSize="sm" color="gray.700" wordBreak="break-all">
                  {user.email}
                </Card.Description>
              </Box>
            </Card.Body>

            <Card.Footer
              px={4}
              py={3}
              bg="purple.50/40"
              borderTopWidth="1px"
              borderColor="purple.100"
              justifyContent="flex-end"
              gap={2}
              flexWrap="wrap"
            >
              <UserRole user={user} />
            </Card.Footer>
          </Card.Root>
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default UsersTableOnSmallDevices
