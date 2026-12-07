'use client'
import { Button, Spinner } from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useRef } from "react";


interface Props {
    position: [number, number],
    textAddress: string,
    endNumberForm: string
}

const AddPendingOrderBTN = ({ position, textAddress, endNumberForm }: Props) => {

    const idempotencyKeyRef = useRef<string>(crypto.randomUUID());





    const queryClient = useQueryClient();

    const router = useRouter()

    const addOrder = (async (data: {endNumberForm: string, latitude: number, longitude: number, textAddress: string }) => {
        await axios.post('/api/order/', data, { headers: { 'Idempotency-Key': idempotencyKeyRef.current }})
    }
    )

    const { mutate: AddOrder, isPending: addingOrderIsPending } = useMutation({
        mutationFn: addOrder,
        onSuccess: () => {
            toast.success('🛍️ Order created successfully!')
            queryClient.invalidateQueries({ queryKey: ['cart'] })
            router.push('/myProfile/myOrders')
        },
        onError: () => {
            toast.error('Failed to create order')
        }
    })
    return (
        <>
            <Button
                marginTop={10}
                size={{ base: 'xs', md: 'md' }}
                bg={'#ba1e9a'}
                _hover={{ bg: '#7008e7' }}
                onClick={async () => {
                    const latitude = position[0]
                    const longitude = position[1]

                    AddOrder({ endNumberForm, latitude, longitude, textAddress })
                }}
            >
                {addingOrderIsPending ? "Add Order ..." : "Check Out"}
                {addingOrderIsPending && <Spinner size={'md'} />}

            </Button>
        </>
    )
}

export default AddPendingOrderBTN
