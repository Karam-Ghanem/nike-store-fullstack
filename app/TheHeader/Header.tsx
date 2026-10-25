'use client'
import { Box, Flex } from '@chakra-ui/react'
import { useState } from 'react';
import MobileLinks from './MobileLinks';
import HeaderIcons from './HeaderIcons';
import HeaderLinks from './HeaderLinks';
import BurgerMobileIcon from './BurgerMobileIcon';
import NikeStoreLogo from './NikeStoreLogo';


const Header = () => {
    const [isOpened, setIsOpened] = useState(false);

    return (
        <>
            <Box className="shadow-lg sticky top-0 z-50 bg-white " marginBottom={10}>
                <Flex padding={6} alignItems={'center'}>
                    <NikeStoreLogo/>
                    <Box flex={1} marginStart={{ base: 4, lg: 16 }}>
                        <HeaderIcons/>
                    </Box>
                    <Flex justify={{ base: 'end', md: 'space-between' }} flex={{ base: 2, md: 2 }} >
                        <HeaderLinks/>
                        <Box className={'md:hidden cursor-pointer'}>
                            <BurgerMobileIcon isOpened={isOpened} setIsOpened={(isOpened)=>setIsOpened(isOpened)}/>
                        </Box>
                    </Flex>
                </Flex>
            </Box>
            {/* mobile links  */}
            <MobileLinks setIsOpened={(isOpened)=>setIsOpened(isOpened)} isOpened={isOpened} />
        </>
    )
}

export default Header
