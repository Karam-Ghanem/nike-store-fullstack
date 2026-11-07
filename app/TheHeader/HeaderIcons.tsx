'use client'
import { Avatar, Box, Flex, Menu, Portal, Span, Text } from "@chakra-ui/react"
import { headerIcon } from "./Data/headerData"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { Favorite } from "../favorite/page"
import { Cart } from "../cart/page"

const HeaderIcons = () => {

    const { data: favoriteProducts = [] } = useQuery<Favorite[]>({
        queryKey: ['favorite'],
        queryFn: async () =>await axios.get('/api/favorite').then(res => res.data),
        staleTime: 1000 * 60,
        retry: 3,
    })


    const { data: productsCart = [], } = useQuery<Cart[]>({
        queryKey: ['cart'],
        queryFn: async () => await axios.get('/api/cart').then(res=>res.data),
        staleTime: 1000 * 60,
        retry: 3,
    })



    const { data: session } = useSession()
    const pathName = usePathname()
    if(pathName.includes('/dashboard')) return null
  return (
      <Flex alignItems={'center'}>
          {headerIcon.map(icon =>
              <Span fontSize={{ base: '17px', sm: '20px', md: '23px', lg: '26px' }} marginEnd={5} cursor={'pointer'} key={icon.value}>
                  {session?.user && icon.value == 'user' ?
                          <Menu.Root positioning={{ placement: "right-end" }}>
                              <Menu.Trigger rounded="full"   marginTop={3}>
                              <Flex  gap={2} alignItems={'center'}>
                                      <Avatar.Root size="sm" cursor={'pointer'}>
                                          <Avatar.Fallback name={session.user.name + " image"} />
                                          <Avatar.Image width={'100%'} src={session?.user?.image || undefined} />
                                      </Avatar.Root>
                                      <Text cursor={'pointer'} color={'#7008e7'} display={{ base: 'none', sm: 'block' }} fontSize={14}>{session.user.name}</Text>
                                </Flex>
                              </Menu.Trigger>
                              <Portal>
                                  <Menu.Positioner>
                                      <Menu.Content>
                                          <Menu.Item value="myProfile">
                                              <Link href={'/myProfile'}>My Profile</Link>
                                          </Menu.Item>
                                          <Menu.Item  value="/logout">
                                          <Link  href={'/api/auth/signout'}>
                                                  Logout
                                              </Link>
                                          </Menu.Item>
                                      </Menu.Content>
                                  </Menu.Positioner>
                              </Portal>
                          </Menu.Root>


                      :
                      <Box marginTop={-2}>
                          <Text color={'red'} fontSize={10}>
                              {icon.value == "heart" ? favoriteProducts!.length : productsCart.length}
                            </Text>
                          <Link href={icon.href}>
                              {icon.icon}
                          </Link>
                      </Box>

                  }

              </Span>
          )}
      </Flex>
  )
}

export default HeaderIcons
