import { Center } from "@chakra-ui/react"


const SeconaryTitle = ({title}:{title:string}) => {
  return (
    <>
    <Center color={'#a800b7'} fontWeight={'bold'} marginBottom={50} fontSize={{base:16,sm:20,md:28,lg:35}}>{title}</Center>
    </>
  )
}
export default SeconaryTitle
