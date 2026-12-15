'use client'
import { Span } from "@chakra-ui/react"
import { headerLinks } from "./Data/headerData"
import Link from "next/link"
import { headerDashBoardLinks } from "./Data/headerData"
import { usePathname } from "next/navigation"
import { isAdmin } from "../user/helperMethod"
import { useSession } from "next-auth/react"
import { Role } from "@prisma/client"

const HeaderLinks = () => {
  const {data:session } = useSession()
  const pathName = usePathname()
  const isDashBoard = pathName.includes('/dashboard')
  const currentUserisAdmin = isAdmin(session?.user.role as Role) ? true : false;
  const currentLinks = isDashBoard ? (currentUserisAdmin ?headerDashBoardLinks : []) : headerLinks
  return (
    <>
      {currentLinks.map(link =>
        <Link  href={link.value} key={link.value} >
          <Span display={{base:'none',md:!currentUserisAdmin && link.value =='/dashboard'?'none' : 'flex'}} className={'hidden md:block'}
              color={'#a800b7'}
            fontSize={isDashBoard ? { base: '30', sm: '13px', md: '9px', lg: '11px',xl:'14px' } : { base: '30', sm: '13px', md: '11px', lg: '16px' }}
              _hover={{ transform: 'translateY(-5px)', color: '#7008e7', transition: '0.9s' }}
            cursor={'pointer'}>
                {link.label}
          </Span>
        </Link>

          )}
    </>
  )
}

export default HeaderLinks
