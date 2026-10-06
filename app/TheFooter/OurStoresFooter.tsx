import { Box } from "@chakra-ui/react"
import { ourStores } from "./FooterData.tsx/FooterData"
import FooterTitle from "./FooterTitle"

const OurStoresFooter = () => {
  return (
    <>
      <FooterTitle title="Our Stores" />
      {ourStores.map(store =>
        <Box marginBottom={2} key={store.value}>{store.label}</Box>
      )}
    </>
  )
}

export default OurStoresFooter
