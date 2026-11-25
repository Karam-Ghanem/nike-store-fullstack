import { Heading } from "@chakra-ui/react"

const MainTitle = ({ title, homePage }: { title: string, homePage ?:boolean}) => {
  return (
    <>
       <Heading wordSpacing={10}
        letterSpacing={{base:-4,sm:-7,md:-8,lg:-9}}
        fontSize={{ base: '35px', sm: '50px', md: '70px', lg: '70px' }}
        marginY={homePage ? { base: '60px 30px', sm: '80px', md: '90px', lg: '150px' } : { base: '30px', sm: '40px', md: '45px', lg: '75px' }}
        textAlign={'center'} color={'#6c14d0'}>
            {title.toUpperCase()}
        </Heading>
    </>
  )
}

export default MainTitle
