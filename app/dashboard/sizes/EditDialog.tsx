// "use client"
import { sizesSchema } from "@/app/api/sizes/route"
import TextError from "@/app/puplicComponents/TextError"
import { Button, Dialog, Field, Input, Portal, Stack } from "@chakra-ui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { size } from "@prisma/client"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useRef } from "react"
import { useForm } from "react-hook-form"


const EditDialog = ({ size }: { size: size }) => {

    const router = useRouter()
    // const [value, setValue] = useState<string>('')
    const ref = useRef<HTMLInputElement | null>(null)
    const {register,formState:{errors},handleSubmit} = useForm({resolver:zodResolver(sizesSchema)})
    return (
        <>

                <Dialog.Root initialFocusEl={() => ref.current}>
                    <Dialog.Trigger asChild>
                        <Button size={'xs'} bg={'blue'} color={'white'} _hover={{ color: "blue", bg: "white" }} >Edit</Button>
                    </Dialog.Trigger>
                    <Portal>
                        <Dialog.Backdrop />
                        <Dialog.Positioner>
                        <form onSubmit={handleSubmit(async (data) => {
                            await axios.patch(`/api/sizes/${size.id}`, { value: data.value })
                            router.refresh()
                        })}>
                            <Dialog.Content>
                                <Dialog.Header>
                                    <Dialog.Title>Edit Size</Dialog.Title>
                                </Dialog.Header>
                                <Dialog.Body pb="4">
                                    <Stack gap="4">
                                        <Field.Root>
                                            <Field.Label>Edited Size</Field.Label>
                                            <Input {...register('value')} defaultValue={size.value || ""} placeholder="Edited Size" />
                                        </Field.Root>
                                        <TextError>{errors.value?.message}</TextError>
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
                                            type="submit"
                                        >
                                            Edit
                                        </Button>
                                    </Dialog.ActionTrigger>
                                </Dialog.Footer>
                            </Dialog.Content>
                        </form>

                        </Dialog.Positioner>
                    </Portal>
                </Dialog.Root>
        </>
    )
}


export default EditDialog