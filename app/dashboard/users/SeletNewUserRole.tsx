'use client'
import { Button, HStack, Portal, Select, Spinner, createListCollection } from "@chakra-ui/react"
import { User } from "@prisma/client"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import {  useState } from "react"
import toast from "react-hot-toast"


const rloes = createListCollection({
    items: [
        { label: "USER", value: "USER" },
        { label: "ADMIN", value: "ADMIN" },
        { label: "SUPERUSER", value: "SUPERUSER" },
    ],
})




const SeletNewUserRole = ({ user, }: { user: User }) => {

    const queryClient = useQueryClient()
    const edituserRole = (async (data:{userId:string,newUserRole:string}) => {
        const { userId, newUserRole } = data
        
        await axios.patch(`/api/users/${userId}`, { newUserRole })
    }
)

    const { mutate: EdituserRole, isPending: editinguserRoleIsPending } = useMutation({
        mutationFn: edituserRole,
        onSuccess: () => {
            toast.success('Editing User Role successfully !')
            queryClient.invalidateQueries({ queryKey: ['products'] })
        },
        onError: () => {
            toast.error("Editing user Role failed")
        }
    })

    const [newUserRole, setNewuserRole] = useState<string>(user.role)
    const currentUserRole = user.role

    

    return (
        <>
            <HStack>
                <Select.Root collection={rloes} size="xs" width="120px">
                    <Select.HiddenSelect />
                    <Select.Control>
                        <Select.Trigger>
                            <Select.ValueText placeholder={user.role} />
                        </Select.Trigger>
                        <Select.IndicatorGroup>
                            <Select.Indicator />
                        </Select.IndicatorGroup>
                    </Select.Control>
                    <Portal>
                        <Select.Positioner>
                            <Select.Content>
                                {rloes.items.map((role) => (
                                        <Select.Item item={role} key={role.value} onClick={() => setNewuserRole(role.value)}>
                                            {role.label}
                                            <Select.ItemIndicator />
                                        </Select.Item>
                                ))}
                            </Select.Content>
                        </Select.Positioner>
                    </Portal>
                </Select.Root>
                {newUserRole != currentUserRole&&
                    <Button bg={'#7008e7'} size={'xs'}
                        color={'white'}
                        _hover={{ bg: '#a800b7', color: 'white' }}
                        onClick={()=>{
                            const userId = user.id 
                            EdituserRole({userId,newUserRole})
                        }}
                        >
                        {editinguserRoleIsPending ? "Editing...":"Save" }
                        {editinguserRoleIsPending &&<Spinner size={'md'}/> }
                    </Button>}

            </HStack>
        </>
    )
}

export default SeletNewUserRole
