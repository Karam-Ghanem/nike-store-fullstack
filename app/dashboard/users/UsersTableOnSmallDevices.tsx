'use client'
import { Avatar, Card, SimpleGrid, Text} from "@chakra-ui/react"
import { User } from "@prisma/client"
import SeletNewUserRole from "./SeletNewUserRole"
import { useState } from "react"
const UsersTableOnSmallDevices = ({ users, isSuperUser }: { users: User[], isSuperUser: boolean }) => {

    const [isSUser, ] = useState(isSuperUser || true)

  return (
    <>
    <SimpleGrid columns={1} gap={5}>
              {users?.map(user =>
                  <Card.Root key={user.id}   >
                      <Card.Body gap="2">
                          <Avatar.Root size="lg" shape="rounded">
                              <Avatar.Image src={user.image || ""} />
                              <Avatar.Fallback name="user img" />
                          </Avatar.Root>
                          <Card.Title mb="2">{user.name}</Card.Title>
                          <Card.Description>
                              {user.email}
                          </Card.Description>
                      </Card.Body>
                      <Card.Footer justifyContent="flex-end">
                          {isSUser ? <SeletNewUserRole user={user} /> : <Text color='red'> Just Super User Can Do It</Text>}
                      </Card.Footer>
                  </Card.Root>
              )}
    </SimpleGrid>


      </>
  )
}

export default UsersTableOnSmallDevices
