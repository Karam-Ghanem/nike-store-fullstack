import { Flex, Span } from "@chakra-ui/react"
import { ContactFooter } from "./FooterData.tsx/FooterData"
import FooterTitle from "./FooterTitle"

const ContactUsFooter = () => {
    return (
        <>
            <FooterTitle title="Contact Us" />
            {ContactFooter.map(
                (contactItem) => {
                    return (
                        <Flex key={contactItem.label} marginBottom={{base:0,md:2}} alignItems={'center'}>
                            <Span marginEnd={2}>{contactItem.icon}</Span>
                            <Span>{contactItem.label}</Span>
                        </Flex>
                    )
                }
            )}
        </>
    )
}

export default ContactUsFooter
