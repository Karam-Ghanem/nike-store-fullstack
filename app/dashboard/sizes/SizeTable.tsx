'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import { Button, Flex, HStack, Table, Text } from "@chakra-ui/react"
import { size } from "@prisma/client"
import axios from "axios"
import EditDialog from "./EditDialog"
import { useRouter } from "next/navigation"
const SizeTable = ({ sizes: sizes }: { sizes: size[] }) => {
    const router = useRouter()

    if (sizes.length < 1) return <MainTitle title="No Sizes To Show" />
    return (
        <>
            <Flex justify={'center'}>
                <Table.Root size="sm" interactive>
                    <Table.Header>
                        <Table.Row>
                            <Table.ColumnHeader textAlign={'center'} fontSize={30} bg={'#f6f6f6'} color={'#6c14d0'} padding={4}> Sizes</Table.ColumnHeader>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        {sizes.map((size: size) => (
                            <Table.Row key={size.id}>
                                <Table.Cell textAlign={'center'} color={'#a800b7'}>
                                    <HStack justifyContent={'space-between'}>
                                        <Text>
                                            <EditDialog size={size} />
                                        </Text>
                                        <Text>{size.value}</Text>
                                        <Text><Button size={'xs'} bg={'red'} color={'white'} _hover={{ color: "red", bg: "white" }} onClick={async () => { await axios.delete(`/api/sizes/${size.id}`); router.refresh() }}>Delete</Button></Text>
                                    </HStack>
                                </Table.Cell>
                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table.Root>
            </Flex>
        </>
    )
}

export default SizeTable
