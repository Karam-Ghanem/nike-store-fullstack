import { Box } from "@chakra-ui/react"

const FooterTitle = ({ title }: { title: string }) => {
    return (
        <>
            <Box marginBottom={4} fontWeight={'bold'} color={'#7008e7'}>{title}</Box>
        </>
    )
}

export default FooterTitle
