import { User } from "@prisma/client"
import SeletNewUserRole from "./SeletNewUserRole"
import { Box, Center, Table, Text } from "@chakra-ui/react"
import { useSession } from "next-auth/react"

const UsersTable = ({users}:{users:User[]}) => {
    const {data:session} = useSession()
    const isSuperUser = users?.find(user=>user.email==session?.user?.email)?.role=="SUPERUSER"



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
                                      {isSuperUser ? <SeletNewUserRole user={user} /> : <Text color='red'> Just Super User Can Do It</Text>}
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

export default UsersTable
