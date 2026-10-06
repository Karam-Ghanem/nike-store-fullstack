import { Span } from "@chakra-ui/react"
import { headerLinks } from "./Data/headerData"

const HeaderLinks = () => {
  return (
    <>
          {headerLinks.map(link =>
              <Span className={'hidden md:block'} color={'#a800b7'} fontSize={{ base: '30', sm: '13px', md: '13px', lg: '18px' }} _hover={{ transform: 'translateY(-5px)', color: '#7008e7', transition: '0.5s' }} cursor={'pointer'} key={link.value}>{link.label}</Span>
          )}
    </>
  )
}

export default HeaderLinks
