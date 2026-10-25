"use client"

import { Button, Dialog, Field, Input, Portal, Stack } from "@chakra-ui/react"
import { size } from "@prisma/client"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useRef, useState } from "react"


const EditDialog = ({ size }: { size: size }) => {

    const router = useRouter()
    const [value, setValue] = useState<string>('')
    const ref = useRef<HTMLInputElement | null>(null)
    return (
        <Dialog.Root initialFocusEl={() => ref.current}>
            <Dialog.Trigger asChild>


                <Button size={'xs'} bg={'blue'} color={'white'} _hover={{ color: "blue", bg: "white" }} >Edit</Button>

            </Dialog.Trigger>
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Content>
                        <Dialog.Header>
                            <Dialog.Title>Edit Size</Dialog.Title>
                        </Dialog.Header>
                        <Dialog.Body pb="4">
                            <Stack gap="4">
                                <Field.Root>
                                    <Field.Label>Edited Size</Field.Label>
                                    <Input onChange={(sizeValue) => setValue(sizeValue.target.value)} defaultValue={size.value || ""} placeholder="Edited Size" />
                                </Field.Root>
                            </Stack>
                        </Dialog.Body>
                        <Dialog.Footer>
                            <Dialog.ActionTrigger asChild>
                                <Button className="cancel" variant="outline">Cancel</Button>
                            </Dialog.ActionTrigger>
                            <Dialog.ActionTrigger asChild>
                                <Button
                                    size={'xs'}
                                    bg={'blue'}
                                    color={'white'}
                                    _hover={{ color: "blue", bg: "white" }}
                                    onClick={async () => {
                                        await axios.patch(`/api/sizes/${size.id}`, { value })
                                        router.refresh()
                                    }}
                                >
                                    Edit
                                </Button>
                            </Dialog.ActionTrigger>
                        </Dialog.Footer>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}


export default EditDialog