'use client'
import { Box, SimpleGrid,  } from "@chakra-ui/react"
import ContactUsFooter from "./ContactUsFooter";
import OurStoresFooter from "./OurStoresFooter";
import GetHelpFooter from "./GetHelpFooter";
import FollowUsFooter from "./FollowUsFooter";
import { usePathname } from "next/navigation";
const Footer = () => {
    const pathName = usePathname()
    if (pathName.includes('/dashboard')) return null
    return (
        <>
            <SimpleGrid marginTop={20} columns={{ base: 1, sm: 1, md: 2, lg: 3, xl: 4 }} gap={{base:6,sm:10,md:6,lg:5}} className="shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]" bg={'#f3f1f1'} padding={4}>
                {/* Contact Us  */}
                <Box>
                    <ContactUsFooter />
                </Box>
                {/* Our Stores */}
                <Box>
                    <OurStoresFooter/>
                </Box>
                {/*  */}
                {/* Get Help */}
                <Box>
                    <GetHelpFooter/>
                </Box>
                {/* Follow Us  */}
                <Box>
                    <FollowUsFooter/>
                </Box>
            </SimpleGrid>

        </>
    )
}

export default Footer
