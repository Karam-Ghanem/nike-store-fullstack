import { Avatar, Card, SimpleGrid} from "@chakra-ui/react"
import { User } from "@prisma/client"
import UserRole from "./UserRole"
const UsersTableOnSmallDevices = ({ users }: { users: User[] }) => {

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
                        <UserRole user={user}/>
                      </Card.Footer>
                  </Card.Root>
              )}
    </SimpleGrid>


      </>
  )
}

export default UsersTableOnSmallDevices
