import prisma from "@/prisma/client"
import { Badge, HStack, Text, VStack } from "@chakra-ui/react"
import { getServerSession } from "next-auth"
import Link from "next/link"
import authOptions from "../auth/authOptions"

const Statistics = async () => {

    const session = await getServerSession(authOptions)

    const user = await prisma.user.findUnique({
        where: {
            email: session?.user?.email || ''
        }
    })
    const favorites = await prisma.favorite.findMany({
        where: {
            userId: user?.id
        }
    })
    const favoriteLength = favorites.length || 0

    const productsCart = await prisma.cart.findMany({
        where: {
            userId: user?.id
        }
    })
    const productsCartLength = productsCart.length || 0


    const orders = await prisma.order.findMany({
        where: {
            userId: user?.id
        }
    })
    const ordersLength = orders.length || 0





    const myPurchasesProducts= await prisma.order.findMany({
        where: {
            status: "PAID",
            userId:session?.user.id
        },
    })

    const myPurchasesProductsLength = myPurchasesProducts.length||0

























    return (
        <>
            <HStack className="bg-linear-15 from-purple-500 to-pink-100" padding={10}>
                <VStack>
                    <Link href={'/myProfile/myOrders'}>
                        <Badge color={'#6c14d0'}>My orders</Badge>
                        <Text fontSize={30}>{ordersLength}</Text>
                    </Link>
                </VStack>
                <VStack>
                    <Link href={'/favorite'}>
                        <Badge color={'#6c14d0'}>My Favorites</Badge>
                        <Text fontSize={30}>{favoriteLength}</Text></Link>
                </VStack>
                <VStack>
                    <Link href={'/cart'}>
                        <Badge color={'#6c14d0'}>My Carts</Badge>
                        <Text fontSize={30}>{productsCartLength}</Text>
                    </Link>

                </VStack>
                <VStack>
                    <Link href={'/my_purchases'}>
                        <Badge color={'#6c14d0'}>My Purchases</Badge>
                        <Text fontSize={30}>{myPurchasesProductsLength}</Text>
                    </Link>

                </VStack>
            </HStack>
        </>
    )
}

export default Statistics
