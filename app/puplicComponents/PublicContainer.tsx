
import { Container } from "@chakra-ui/react"
import { PropsWithChildren } from "react"

const PublicContainer = ({children}:PropsWithChildren) => {
  return (
    <>
          <Container minHeight={'100vh'} display={'flex'} flexDirection={'column'}>
              {children}
          </Container>
    </>
  )
}

export default PublicContainer
