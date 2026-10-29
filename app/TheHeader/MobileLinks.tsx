'use client'
import { Box } from "@chakra-ui/react"
import { headerLinks } from "./Data/headerData"
import { usePathname } from "next/navigation"
import { headerDashBoardLinks } from "./Data/headerData"
import Link from "next/link"

const MobileLinks = ({isOpened,setIsOpened}:{isOpened:boolean,setIsOpened:(isOpened:boolean)=>void}) => {
  const pathName = usePathname()
  const isDashBoard = pathName.includes('/dashboard')
  const currentLinks = isDashBoard ? headerDashBoardLinks : headerLinks
  return (
    <>
          {isOpened &&
        <Box className='shadow-lg block md:hidden sticky top-22 z-50 bg-white'>
          {currentLinks.map(link =>
            <Box
            onClick={()=>{
                setIsOpened(false)
            }}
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
        }
    </>
  )
}

export default MobileLinks
