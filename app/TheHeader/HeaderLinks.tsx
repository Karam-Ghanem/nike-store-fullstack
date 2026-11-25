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
        <Link href={link.value} key={link.value}>
          <Span className={'hidden md:block'}
          marginRight={isDashBoard ?0 : 5}
              color={'#a800b7'}
            fontSize={isDashBoard ? { base: '30', sm: '13px', md: '13px', lg: '14px' } : { base: '30', sm: '13px', md: '13px', lg: '18px' }}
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
