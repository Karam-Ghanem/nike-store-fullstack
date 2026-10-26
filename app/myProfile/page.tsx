'use client'
import { useSession } from "next-auth/react"
import MainTitle from "../puplicComponents/MainTitle"
import { Image, Text } from "@chakra-ui/react"

const MyProfile = () => {
  const {data:session} = useSession()
  return (
    <>
    <MainTitle title={session?.user?.name+" profile"}/>
    <Image src={session?.user?.image || "/Karam.jpg"} alt={session?.user?.name+" image"} width={200} height={200}/>
    <Text>{session?.user?.name}</Text>
    <Text>{session?.user?.email}</Text>
    </>
  )
}

export default MyProfile
