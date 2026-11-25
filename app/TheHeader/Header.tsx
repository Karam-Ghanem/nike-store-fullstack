'use client'
import { Box, Flex } from '@chakra-ui/react'
import HeaderIcons from './HeaderIcons';
import HeaderLinks from './HeaderLinks';
import BurgerMobileIcon from './BurgerMobileIcon';
import NikeStoreLogo from './NikeStoreLogo';
import { usePathname } from 'next/navigation';


const Header = () => {
    const pathName = usePathname()
    const isDashBoard = pathName.includes('/dashboard')

    return (
        <>
                <Flex padding={6} alignItems={'center'} className="shadow-lg sticky top-0 z-50 bg-white " marginBottom={10}>
                    <NikeStoreLogo/>
                    <Box flex={1} marginStart={{ base: 4, lg: 16 }} display={isDashBoard ? 'none' : 'flex'}>
                        <HeaderIcons/>
                    </Box>
                    <Flex justify={{ base: 'end', md: 'space-between' }} flex={{ base: 2, md: 2 }} >

                    <HeaderLinks />

                        <Box className={'md:hidden cursor-pointer'}>
                            <BurgerMobileIcon />
                        </Box>
                    </Flex>
                </Flex>
        </>
    )
}

export default Header
