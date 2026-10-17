'use client'
import { Flex, Span } from "@chakra-ui/react"
import { headerIcon } from "./Data/headerData"
import { usePathname } from "next/navigation"

const HeaderIcons = () => {
    const pathName = usePathname()
    if(pathName.includes('/dashboard')) return null
  return (
      <Flex>
          {headerIcon.map(icon =>
              <Span fontSize={{ base: '17px', sm: '20px', md: '23px', lg: '26px' }} marginEnd={5} cursor={'pointer'} key={icon.value}>{icon.icon}</Span>
          )}
      </Flex>
  )
}

export default HeaderIcons
