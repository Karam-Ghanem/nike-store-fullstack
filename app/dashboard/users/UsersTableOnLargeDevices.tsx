import { User } from "@prisma/client"
import { Box, Center, Table } from "@chakra-ui/react"
import UserRole from "./UserRole"


const UsersTableOnLargeDevices = ({ users }: { users: User[]}) => {



  return (
    <>
          <Center >
              <Box width={800}>
                  <Table.Root size="sm">
                      <Table.Header>
                          <Table.Row>
                              <Table.ColumnHeader textAlign={'center'} fontWeight={'bold'}>User Name</Table.ColumnHeader>
                              <Table.ColumnHeader textAlign={'center'} fontWeight={'bold'}>User Role</Table.ColumnHeader>
                              <Table.ColumnHeader textAlign={'center'} fontWeight={'bold'}>Email</Table.ColumnHeader>
                              <Table.ColumnHeader fontWeight={'bold'}>Edit User Role</Table.ColumnHeader>
                          </Table.Row>
                      </Table.Header>
                      <Table.Body>
                          {users?.map((user) => (
                              <Table.Row key={user.id}>
                                  <Table.Cell textAlign={'center'} color={'#6c14d0'}>{user.name}</Table.Cell>
                                  <Table.Cell textAlign={'center'} color={'#6c14d0'}>{user.role}</Table.Cell>
                                  <Table.Cell textAlign={'center'} color={'#6c14d0'}>{user.email}</Table.Cell>
                                  <Table.Cell color={'#6c14d0'}>
                                    <UserRole user={user}/>
                                  </Table.Cell>
                              </Table.Row>
                          ))}
                      </Table.Body>
                  </Table.Root>
              </Box>
          </Center>
    </>
  )
}

export default UsersTableOnLargeDevices
