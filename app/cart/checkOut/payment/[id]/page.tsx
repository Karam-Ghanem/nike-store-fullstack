import type { Metadata } from "next"
import MainTitle from "@/app/puplicComponents/MainTitle"
import { Box, Button, Card, Image, Flex } from "@chakra-ui/react"
import Link from "next/link"

export const metadata: Metadata = {
    title: "Payment",
}

const PaymentPage = async ({ params }: { params: Promise<{ id: string }> }) => {

    const { id } = await params
    const orderId = parseInt(id)

    return (
        <>
            <MainTitle title="payment" />
            <Flex justify={'center'}>
                <Card.Root flexDirection="row" overflow="hidden" maxW="xl">
                    <Image
                        objectFit="cover"
                        maxW={{base:'100px',sm:'200px'}}
                        src="/shamCash.jfif"
                        alt="Sham Cash"
                    />
                    <Box>
                        <Card.Body>
                            <Card.Title mb="2">Sham Cash</Card.Title>
                            <Card.Description>
                                Pay quickly and securely using your Cham Cash wallet via QR code or phone number.
                            </Card.Description>
                        </Card.Body>
                        <Card.Footer>
                            <Link href={`/cart/checkOut/payment/${orderId}/shamcash`}>
                                <Button size={{ base: 'xs', md: 'md' }}
                                    bg={'#7008e7'}
                                    _hover={{ bg: '#ba1e9a' }}>Continue To Pay
                                </Button>
                            </Link>
                        </Card.Footer>
                    </Box>
                </Card.Root>
            </Flex>

        </>
    )
}

export default PaymentPage