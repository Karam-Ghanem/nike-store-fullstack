import { Box, Span } from "@chakra-ui/react"
import Link from "next/link"

const NikeStoreLogo = () => {
  return (
    <Link href={'/'}>
          <Box fontSize={{ base: '30px', sm: '30px', md: '30px', lg: '30px' }}
       fontWeight={'bold'}
        color={'#a800b7'}
         flex={1}>
        NIK
        <Span color={'#7008e7'}>
        E
        </Span>
        </Box>
    </Link>
  )
}

export default NikeStoreLogo
