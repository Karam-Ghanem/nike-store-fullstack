'use client'
import TextError from "@/app/puplicComponents/TextError"
import { isAdmin } from "@/app/user/helperMethod"
import { Box, Button, CloseButton, Dialog, Field, Input, Portal, Spinner, Stack } from "@chakra-ui/react"
import { Role } from "@prisma/client"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useSession } from "next-auth/react"
import { useState } from "react"
import toast from "react-hot-toast"
interface Props {
    pageSize: number,
    paginationId:number
}
const EditPageSizeDialog = ({ pageSize, paginationId }: Props) => {
    const { data: session } = useSession()

    const [newPageSize,setNewPageSize] = useState(pageSize)
    const [error,setError] = useState('')
    const queryClient = useQueryClient()

    const editPageSize = async (data: { newPageSize: number, paginationId: number }) => {
        const { newPageSize, paginationId } = data
        await axios.patch(`/api/pagination`, { newPageSize, paginationId })
    }
    const { mutate: EditPageSize, isPending } = useMutation({
        mutationFn: editPageSize,
        onSuccess: () => {
            toast.success('Page Size Updated Successfully')
            queryClient.invalidateQueries({ queryKey: ['pagination-rules']})
        },
        onError: () => {
            toast.error('Error Updating Page Size')
        }
    })

    return (
        <>
            <Dialog.Root>
                <Dialog.Trigger asChild>
                    {session&&isAdmin(session?.user.role as Role) ? <Button bg={'orange'} color={'white'} _hover={{ bg: '#6c14d0' }} size="xs">
                        {pageSize}
                    </Button> :
                        <Box>
                            {isPending ? 'Editing...' : pageSize}
                            {isPending && <Spinner size={'xs'} />}
                        </Box>
                    }
                </Dialog.Trigger>
                <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                        <Dialog.Content>
                            <Dialog.Header>
                                <Dialog.Title>Editing Page Size</Dialog.Title>
                            </Dialog.Header>
                            <Dialog.Body pb="4">
                                <Stack gap="4">
                                    <Field.Root>
                                        <Input value={newPageSize} onInput={(newPageSize) => setNewPageSize(Number(newPageSize.currentTarget.value))} placeholder="Enter New PageSize" />
                                        <TextError>{error}</TextError>
                                    </Field.Root>
                                </Stack>
                            </Dialog.Body>
                            <Dialog.Footer>
                                <Dialog.ActionTrigger asChild>
                                    <Button variant="outline">Cancel</Button>
                                </Dialog.ActionTrigger>
                                <Dialog.ActionTrigger asChild>
                                    <Button
                                        bg={'orange'}
                                        color={'white'}
                                        _hover={{ bg: 'green' }}
                                        size="xs"
                                        onClick={() => {
                                            if(!newPageSize || newPageSize<1){
                                                toast.error('Page Size must be greater than 0')
                                                return setError('Page Size must be greater than 0')
                                            }
                                            EditPageSize({ newPageSize, paginationId })
                                        }}
                                    >
                                        {isPending ? 'Editing...' : 'Edit'}
                                        {isPending && <Spinner size={'xs'} />}
                                    </Button>
                                </Dialog.ActionTrigger>

                            </Dialog.Footer>
                            <Dialog.CloseTrigger asChild>
                                <CloseButton size="sm" />
                            </Dialog.CloseTrigger>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </>
    )
}

export default EditPageSizeDialog
