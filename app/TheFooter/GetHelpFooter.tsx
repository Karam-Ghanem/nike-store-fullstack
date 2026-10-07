import { Box } from "@chakra-ui/react"
import { getHelpLinks } from "./FooterData.tsx/FooterData"
import FooterTitle from "./FooterTitle"

const GetHelpFooter = () => {
  return (
    <>
      <FooterTitle title="Get Help" />
      {getHelpLinks.map(store =>
        <Box marginBottom={{base:0,md:2}} key={store.value}>{store.label}</Box>
      )}
    </>
  )
}

export default GetHelpFooter
