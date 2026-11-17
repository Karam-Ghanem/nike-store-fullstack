'use client'
import { useSession } from "next-auth/react"
import MainTitle from "../puplicComponents/MainTitle"
import { Button, Image, Text } from "@chakra-ui/react"
import Link from "next/link"

const MyProfile = () => {
  const {data:session} = useSession()
  return (
    <>
    <MainTitle title={session?.user?.name+" profile"}/>
    <Image src={session?.user?.image || "/Karam.jpg"} alt={session?.user?.name+" image"} width={200} height={200}/>
    <Text>{session?.user?.name}</Text>
    <Text>{session?.user?.email}</Text>
      <Link href={'/myProfile/myOrders'}>
        <Button>
          my orders
        </Button>
      </Link>
    </>
  )
}

export default MyProfile
