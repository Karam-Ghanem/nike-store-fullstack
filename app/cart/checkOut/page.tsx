'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import { Box, Button, SimpleGrid, Spinner } from "@chakra-ui/react"
import MapComponent from "./MapComponent"
import PhoneInputComponent from "./PhoneInputComponent"
import CheckOutOrderTable from "./CheckOutOrderTable"
import { useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import CartTableSkeleton from "../CartTableSkeleton"
import Link from "next/link"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"

export interface Address {
  textAddress: string;
  latlng: {
    lat: number,
    lng: number
  }
}


const CheckOutpage = () => {
  const [endNumberForm, setEndNumberForm] = useState('')

  const [position, setPosition] = useState<[number, number]>([35.3614, 35.9264]);
  const [textAddress, setTextAddress] = useState<string>('Loading Text Address...');
  const [totalAmount, setTotalAmount] = useState<number>(0)


  const { data: productsCart, isLoading } = useQuery({
    queryKey: ['cart'],
    queryFn: async () => await axios.get('/api/cart').then(res => res.data)
  })

  const router = useRouter()

  const addOrder = (async (data: { totalAmount: number, endNumberForm: string, latitude: number, longitude: number, textAddress: string }) => {
    await axios.post('/api/order/', data)
  }
  )


  const queryClient = useQueryClient();

  const { mutate: AddOrder, isPending: addingOrderIsPending } = useMutation({
    mutationFn: addOrder,
    onSuccess: () => {
      toast.success('🛍️ Order created successfully!')
      queryClient.invalidateQueries({ queryKey: ['cart'] })
      router.push('/myProfile/myOrders')
    },
    onError: () => {
      toast.error('❌ Failed to create order')
    }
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
          {isLoading ? <CartTableSkeleton /> : <CheckOutOrderTable productsCart={productsCart} setTotalAmount={(totalAmount) => setTotalAmount(totalAmount)} />}
        </Box>
      </SimpleGrid>
      <Button
        marginTop={10}
        size={{ base: 'xs', md: 'md' }}
        bg={'#ba1e9a'}
        _hover={{ bg: '#7008e7' }}
        onClick={async () => {
          const latitude = position[0]
          const longitude = position[1]
          AddOrder({ totalAmount, endNumberForm, latitude, longitude, textAddress })


        }}
      >
        {addingOrderIsPending ? "Add Order ..." : "Check Out"}
        {addingOrderIsPending && <Spinner size={'md'} />}

      </Button>
    </>
  )
}

export default CheckOutpage