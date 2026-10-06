import { Heading } from "@chakra-ui/react"

const MainTitle = ({title}:{title:string}) => {
  return (
    <>
          <Heading letterSpacing={-9} fontSize={{ base: '35px', sm: '50px', md: '70px', lg: '90px' }} marginY={{ base: '50px', sm: '80px', md: '90px', lg: '150px' }} textAlign={'center'} color={'#6c14d0'}>{title.toUpperCase()}</Heading>
    </>
  )
}

export default MainTitle
