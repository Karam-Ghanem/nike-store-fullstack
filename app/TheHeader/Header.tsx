import { Box, Flex, VStack } from '@chakra-ui/react'
import HeaderIcons from './HeaderIcons';
import HeaderLinks from './HeaderLinks';
import BurgerMobileIcon from './BurgerMobileIcon';
import NikeStoreLogo from './NikeStoreLogo';
import DemoRoleSwitcher from './DemoRoleSwitcher';


const Header = () => {

    return (
        <>
                <Flex padding={6} gap={{base:2,sm:8,md:0,lg:12,xl:24}} alignItems={'center'} className="shadow-lg sticky top-0 z-50 bg-white " marginBottom={10}>
                    <NikeStoreLogo/>
                    <HeaderIcons />
                    <Box display={{base:'none',md:'block'}}>
                    <DemoRoleSwitcher />
                    </Box>
                    <Flex justify={{ base: 'end', md: 'space-around' }} flex={{ base: 2, md: 2 }} >
                    <HeaderLinks />
                        <Box className={'md:hidden cursor-pointer'}>
                            <VStack >
                            <DemoRoleSwitcher />
                            <BurgerMobileIcon />
                            </VStack>
                        </Box>
                    </Flex>
                </Flex>
        </>
    )
}

export default Header
