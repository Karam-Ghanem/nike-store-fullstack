'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import { Box, SimpleGrid, Text } from "@chakra-ui/react"
import PhoneInputComponent from "./PhoneInputComponent"
import CheckOutOrderTable from "./CheckOutOrderTable"
import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import CartTableSkeleton from "../CartTableSkeleton"
import { Cart } from "../page"
import dynamic from "next/dynamic"
import AddPendingOrderBTN from "./payment/AddPendingOrderBTN"


const MapComponent = dynamic(() => import('./MapComponent'), {
    ssr: false,
    loading: () => <Text>Loading map...</Text>,
})


const CheckOutpageComponent = ({ initialUnConfirmedOrder }: { initialUnConfirmedOrder: Cart[] }) => {
    const [endNumberForm, setEndNumberForm] = useState('')

    const [position, setPosition] = useState<[number, number]>([35.3614, 35.9264]);
    const [textAddress, setTextAddress] = useState<string>('Loading Text Address...');


    const { data: productsCart, isLoading } = useQuery({
        queryKey: ['cart', initialUnConfirmedOrder],
        queryFn: async () => await axios.get('/api/cart').then(res => res.data),
        initialData: initialUnConfirmedOrder
    })



    return (
        <>
            <MainTitle title="check out" />
            <SimpleGrid columns={{ base: 1, md: 2 }} gap={10}>
                <Box className="Number + Map" marginTop={{ base: 0, md: 0, lg: -20 }}>
                    <Box className="PhoneNumber">
                        <PhoneInputComponent setEndNumberForm={(endNumberForm) => setEndNumberForm(endNumberForm)} />
                    </Box>
                    <Box className="map">
                        <MapComponent position={position} textAddress={textAddress} setPosition={(position) => setPosition(position)} setAddressText={(addressText) => setTextAddress(addressText)} />
                    </Box>
                </Box>
                <Box className="Table">
                    {isLoading ? <CartTableSkeleton /> : <CheckOutOrderTable productsCart={productsCart} />}
                </Box>
            </SimpleGrid>
            <AddPendingOrderBTN endNumberForm={endNumberForm} position={[position[0], position[1]]}  textAddress={textAddress} />

        </>
    )
}

export default CheckOutpageComponent;
