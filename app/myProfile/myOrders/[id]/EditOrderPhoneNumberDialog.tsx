import PhoneInputComponent from "@/app/cart/checkOut/PhoneInputComponent"
import {
    Button,
    CloseButton,
    Dialog,
    Portal,
    Spinner,
} from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"
import { Tooltip } from "@/components/ui/tooltip"
import { useId } from "react"
import { OrderInterface } from "../page"

const EditOrderPhoneNumberDialog = ({ order }: { order: OrderInterface}) => {
    const triggerId = useId()
    const queryClient = useQueryClient()

    const editOrderPhoneNumber = (async (data: { orderId: number, newPhoneNumber: string }) => {
        const { newPhoneNumber, orderId } = data
        await axios.patch(`/api/order/${orderId}`, { newPhoneNumber })
    })


    const { mutate: EditOrderPhoneNumber, isPending: editingPhoneNumberIsPending } = useMutation({
        mutationFn: editOrderPhoneNumber,
        onSuccess: () => {
            toast.success("Phone Number Edited Successfully !")
            queryClient.invalidateQueries({ queryKey: ['order'] })
        },
        onError: () => {
            toast.error("Failed To Edit Phone Number ")
        }
    })
    const [endNumberForm, setEndNumberForm] = useState('')
    return (
        <>
            <Dialog.Root placement="center" size={'xs'}>
                    <Tooltip
                        ids={{ trigger: triggerId }}
                        positioning={{ placement: "top" }}
                        content="Edit Phone Number"
                    >
                <Dialog.Trigger asChild>
                        <Button marginLeft={-4} variant="plain" size={{ base: 'xs', lg: 'md' }} color={'#6b13d0'} _hover={{ bg: '#7008e7', color: 'white' }}>
                            {editingPhoneNumberIsPending ? "Editing..." : order.userPhoneNumber}
                            {editingPhoneNumberIsPending && <Spinner size={'md'} />}
                        </Button>
                </Dialog.Trigger>

                    </Tooltip>

                <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                        <Dialog.Content>
                            <Dialog.Body pt="4">

                                <Dialog.Title>Edit Phone Number</Dialog.Title>



                                <Dialog.Description mb="2" mt={'4'}>
                                    Enter New Phone Number
                                </Dialog.Description>




                                <PhoneInputComponent
                                 setEndNumberForm={(newEndUserNumberPhone) => setEndNumberForm(newEndUserNumberPhone)}
                                  />


                                <Dialog.ActionTrigger asChild>
                                    <Button
                                        bg={'#6b13d0'}
                                        _hover={{ bg: 'green' }}
                                        disabled={endNumberForm == ""}
                                        
                                        onClick={() => {
                                            const newPhoneNumber = endNumberForm
                                            const orderId = order.id
                                            EditOrderPhoneNumber({ newPhoneNumber, orderId })
                                        }}
                                    >
                                        {editingPhoneNumberIsPending ? "Editing..." : "Save"}
                                        {editingPhoneNumberIsPending && <Spinner size={'md'} />}
                                    </Button>
                                </Dialog.ActionTrigger>



                            </Dialog.Body>
                            <Dialog.CloseTrigger top="0" insetEnd="-12" asChild>
                                <CloseButton bg="bg" size="sm" />
                            </Dialog.CloseTrigger>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </>
    )
}

export default EditOrderPhoneNumberDialog
