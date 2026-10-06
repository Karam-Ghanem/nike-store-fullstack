import { Box } from "@chakra-ui/react"
import { socialLinks } from "./FooterData.tsx/FooterData"
import FooterTitle from "./FooterTitle"

const FollowUsFooter = () => {
  return (
    <>
      <FooterTitle title="Follow Us" />
      {socialLinks.map(socialItem =>
        <Box marginBottom={3} key={socialItem.value}>{socialItem.icon}</Box>
      )}
    </>
  )
}

export default FollowUsFooter
