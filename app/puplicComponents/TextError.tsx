import { Text } from "@chakra-ui/react"
import { PropsWithChildren } from "react"

const TextError = ({ children }:PropsWithChildren) => {
  return (
    <>
          <Text color='red'>{children}</Text>
    </>
  )
}

export default TextError
