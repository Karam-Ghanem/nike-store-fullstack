'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import { Box, Button, Center, Flex, Input, Text } from "@chakra-ui/react"
import axios from "axios"
import { useForm } from "react-hook-form"
import { Table } from "@chakra-ui/react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { size } from "@prisma/client"
import { useRouter } from "next/navigation"
const AddProductSizes = () => {
    const queryClient = useQueryClient()

    const addSizeMutation = useMutation({
        mutationFn: (newSize: { value: string }) => axios.post('/api/sizes', newSize).then(res=>res.data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['sizes'] });
            reset()
        },
    });
    const {data:Sizes} = useQuery<size[]>({
        queryKey:['sizes'],
        queryFn:()=>axios.get('/api/sizes').then(res=>res.data),
        staleTime:60*1000,
        retry:3,
    })
    const { register,handleSubmit,reset } = useForm()
    const router = useRouter()
    return (
        <>
            <MainTitle title="add product sizes" />
            <Box>
                <form onSubmit={handleSubmit(async (data) => {
                    // await axios.post('/api/sizes', data);
                    addSizeMutation.mutate(data as {value:string})
                }
                )}>
                    <Flex direction={'column'} alignItems={'center'}>
                        <Box>
                            <Input {...register("value")} width={600} maxWidth={600} display={'block'} type="number" placeholder="Enter One Size To Add " />
                            <Center >
                                <Button type="submit" bg={'#6b13cf'} color="white" marginTop={4} >Add Size </Button>
                            </Center>
                        </Box>
                    </Flex>
                </form>
            </Box>
            <Box>
                <Table.Root size="sm" marginBottom={1000}>
                    <Table.Header>
                        <Table.Row>
                            <Table.ColumnHeader>Size</Table.ColumnHeader>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        {Sizes?.map((size) => (
                            <Table.Row key={size.id}>
                                <Table.Cell>
                                    <Flex justify={'space-between'}>
                                        <Text>{size.value}</Text>
                                        <Button bg={'red'}  onClick={async()=>{
                                            await axios.delete('/api/sizes/'+size.id);
                                            router.refresh()
                                        }}>Delete</Button>
                                    </Flex>
                                </Table.Cell>

                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table.Root>
            </Box>
        </>
    )
}

export default AddProductSizes
