import dynamic from 'next/dynamic';

const MapComponent = dynamic(
    () => import('@/app/cart/checkOut/MapComponent'),
    {
        ssr: false,
        loading: () => <p>Loading Map...</p>
    }
);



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
import { OrderInterface } from "../page"
import { Tooltip } from "@/components/ui/tooltip"
import { useId } from "react"

const EditOrderDeliveryLocationDialog = ({ order }: { order: OrderInterface }) => {

    const triggerId = useId()

    const [textAddress, setTextAddress] = useState('')
    const [position, setPosition] = useState<[number, number]>([35.3614, 35.9264]);

    const queryClient = useQueryClient()


    const editOrderDeliveryLocation = (async (data: { orderId: number, data: { latitude: number, longitude: number, textAddress: string } }) => {
        const { orderId } = data
        await axios.patch(`/api/order/${orderId}`, data.data)
    })


    const { mutate: EditOrderDeliveryLocation, isPending: editingDeliveryLocationIsPending } = useMutation({
        mutationFn: editOrderDeliveryLocation,
        onSuccess: () => {
            toast.success("Delivery Location Edited Successfully !")
            queryClient.invalidateQueries({ queryKey: ['order'] })
        },
        onError: () => {
            toast.error("Failed To Edit Delivery Location ")
        }
    })
    return (
        <>
                <Dialog.Root placement="center" size={'xs'} >
                    <Tooltip
                        ids={{ trigger: triggerId }}
                        positioning={{ placement: "top" }}
                        content="Edit Delivery Location"
                    >
                        <Dialog.Trigger asChild>

                            <Button variant="plain" size={{ base: 'xs', lg: 'sm' }} color={'#6b13d0'} _hover={{ bg: '#7008e7', color: 'white' }}>
                                {editingDeliveryLocationIsPending ? "Editing..." : order.textAddress}
                                {editingDeliveryLocationIsPending && <Spinner size={'md'} />}
                            </Button>
                        </Dialog.Trigger>
                    </Tooltip>


                    <Portal>
                        <Dialog.Backdrop />
                        <Dialog.Positioner>
                            <Dialog.Content>
                                <Dialog.Body pt="4">

                                    <Dialog.Title>Edit Delivery Location</Dialog.Title>



                                    <Dialog.Description mb="2" mt={'4'}>
                                        Select A New Delivery Location
                                    </Dialog.Description>

                                    <MapComponent
                                        setPosition={(newPosition) => setPosition(newPosition)}
                                        textAddress={textAddress} position={position}
                                        setAddressText={(newTextAddress) => setTextAddress(newTextAddress)}
                                    />

                                    <Dialog.ActionTrigger asChild>
                                        <Button
                                            marginTop={10}
                                            bg={'#6b13d0'}
                                            _hover={{ bg: 'green' }}
                                            onClick={() => {
                                                const orderId = order.id
                                                const latitude = position[0]
                                                const longitude = position[1]
                                                EditOrderDeliveryLocation({ orderId, data: { latitude, longitude, textAddress } })
                                            }}
                                        >
                                            {editingDeliveryLocationIsPending ? "Editing..." : "Save"}
                                            {editingDeliveryLocationIsPending && <Spinner size={'md'} />}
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

export default EditOrderDeliveryLocationDialog
