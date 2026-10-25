'use client'
import { Flex, Span } from "@chakra-ui/react"
import { headerIcon } from "./Data/headerData"
import { usePathname } from "next/navigation"
import Link from "next/link"

const HeaderIcons = () => {
    const pathName = usePathname()
    if(pathName.includes('/dashboard')) return null
  return (
      <Flex>
          {headerIcon.map(icon =>
              <Span fontSize={{ base: '17px', sm: '20px', md: '23px', lg: '26px' }} marginEnd={5} cursor={'pointer'} key={icon.value}>
                  <Link href={icon.href}>
                      {icon.icon}
                  </Link>
              </Span>
          )}
      </Flex>
  )
}

export default HeaderIcons
