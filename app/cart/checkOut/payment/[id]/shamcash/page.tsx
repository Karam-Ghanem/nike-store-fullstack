import type { Metadata } from "next"
import MainTitle from "@/app/puplicComponents/MainTitle"
import { Center } from "@chakra-ui/react"
import CompletePaymentProcessBTN from "../CompletePaymentProcessBTN"

export const metadata: Metadata = {
    title: "Sham Cash Payment",
}

const ShamCashpage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params
    const orderId = parseInt(id)

    return (
        <>
            <MainTitle title="sham cash" />
            <Center>
                <CompletePaymentProcessBTN orderId={orderId} />
            </Center>
        </>
    )
}

export default ShamCashpage