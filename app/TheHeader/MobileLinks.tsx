'use client'
import { Box } from "@chakra-ui/react"
import { headerLinks } from "./Data/headerData"
import { usePathname } from "next/navigation"
import { headerDashBoardLinks } from "./Data/headerData"

const MobileLinks = ({isOpened}:{isOpened:boolean}) => {
  const pathName = usePathname()
  const isDashBoard = pathName.includes('/dashboard')
  const currentLinks = isDashBoard ? headerDashBoardLinks : headerLinks
  if (pathName.includes('/dashboard')) return null
  return (
    <>
          {isOpened &&
        <Box className='shadow-lg block md:hidden sticky top-22 z-50 bg-white'>
          {currentLinks.map(link =>
                      <Box  color={'#a800b7'} cursor={'pointer'} _hover={{ transform: 'translateX(20px)', color: '#a800b7', transition: '0.5s' }} borderBottom={'1px solid #ffd6ff'} padding={2} key={link.value}>{link.label}</Box>
                  )}
              </Box>}    </>
  )
}

export default MobileLinks
