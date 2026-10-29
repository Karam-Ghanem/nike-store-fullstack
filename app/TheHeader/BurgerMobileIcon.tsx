
'use client'
import { Box, Button, Menu, Portal } from "@chakra-ui/react"
import { FaBars } from "react-icons/fa"
import { headerDashBoardLinks, headerLinks } from "./Data/headerData"
import { usePathname } from "next/navigation"
import Link from "next/link"

const BurgerMobileIcon = () => {
  const pathName = usePathname()
  const isDashBoard = pathName.includes('/dashboard')
  const currentLinks = isDashBoard ? headerDashBoardLinks : headerLinks

  return (
    <>
      <Menu.Root>
        <Menu.Trigger asChild>
          <Button variant="outline" size="xs">
            <FaBars  color='#a800b7' size={25} />
          </Button>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
              <Menu.Content  marginTop={5} marginRight={-6}>
                <Box className='shadow-lg block md:hidden sticky z-50 bg-white'>
                  {currentLinks.map(link =>
                    <Box

                      color={'#a800b7'}
                      cursor={'pointer'}
                      _hover={{ transform: 'translateX(20px)', color: '#a800b7', transition: '0.5s' }}
                      borderBottom={'1px solid #ffd6ff'}
                      padding={2}
                      key={link.value}>
                      <Link href={link.value}>
                        {link.label}
                      </Link>
                    </Box>
                  )}
                </Box>
              </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>
    </>
  )
}

export default BurgerMobileIcon
