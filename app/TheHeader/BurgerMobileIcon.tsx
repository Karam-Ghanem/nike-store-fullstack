'use client'
import { Button, Menu, Portal } from "@chakra-ui/react"
import { FaBars } from "react-icons/fa"
import { headerDashBoardLinks, headerLinks } from "./Data/headerData"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { isAdmin } from "../user/helperMethod"
import { useSession } from "next-auth/react"
import { Role } from "@prisma/client"

const BurgerMobileIcon = () => {
  const { data: session } = useSession()
  const pathName = usePathname()
  const isDashBoard = pathName.includes('/dashboard')
  const currentLinks = isDashBoard ? headerDashBoardLinks : headerLinks
  const currentUserisAdmin = Boolean(isAdmin(session?.user.role as Role))

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline" size="xs">
          <FaBars color='#a800b7' size={25} />
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content marginTop={5} marginRight={-6} bg="white" shadow="lg" p={1}>
            {currentLinks.map((link) => {
              const hideDashboardLink = !currentUserisAdmin && link.value === '/dashboard'

              return (
                <Menu.Item
                  key={link.value}
                  value={link.value}
                  asChild
                  display={{
                    base: hideDashboardLink ? 'none' : 'block',
                    md: 'none',
                  }}
                  color={'#a800b7'}
                  cursor={'pointer'}
                  _hover={{ transform: 'translateX(8px)', color: '#a800b7', transition: '0.3s' }}
                  borderBottom={'1px solid #ffd6ff'}
                  padding={2}
                >
                  <Link href={link.value} style={{ display: 'block', width: '100%' }}>
                    {link.label}
                  </Link>
                </Menu.Item>
              )
            })}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  )
}

export default BurgerMobileIcon