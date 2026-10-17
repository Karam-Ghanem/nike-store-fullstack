'use client'
import { Span } from "@chakra-ui/react"
import { headerLinks } from "./Data/headerData"
import Link from "next/link"
import { headerDashBoardLinks } from "./Data/headerData"
import { usePathname } from "next/navigation"

const HeaderLinks = () => {
  const pathName = usePathname()
  const isDashBoard = pathName.includes('/dashboard')
  const currentLinks = isDashBoard? headerDashBoardLinks : headerLinks
  return (
    <>
      {currentLinks.map(link =>
            <Span key={link.value} className={'hidden md:block'}
              color={'#a800b7'}
              fontSize={{ base: '30', sm: '13px', md: '13px', lg: '18px' }}
              _hover={{ transform: 'translateY(-5px)', color: '#7008e7', transition: '0.5s' }}
              cursor={'pointer'}>
              <Link href={"/"+link.value}>
                {link.label}
              </Link>
            </Span>
          )}
    </>
  )
}

export default HeaderLinks
