import { Flex, Span } from "@chakra-ui/react"
import { headerIcon } from "./Data/headerData"

const HeaderIcons = () => {
  return (
      <Flex>
          {headerIcon.map(icon =>
              <Span fontSize={{ base: '17px', sm: '20px', md: '23px', lg: '26px' }} marginEnd={5} cursor={'pointer'} key={icon.value}>{icon.icon}</Span>
          )}
      </Flex>
  )
}

export default HeaderIcons
