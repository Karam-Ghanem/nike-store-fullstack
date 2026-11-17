'use client'
import { Box, Flex } from "@chakra-ui/react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { PropsWithChildren } from "react"
import { FaArrowDown, FaArrowUp } from "react-icons/fa"

const SortingArrows = ({ children }: PropsWithChildren) => {
    const searchParams = useSearchParams()
    const orderBy = searchParams.get('orderBy')
    return (
        <>
            <Flex alignItems={'center'}>
                <Box display={orderBy == 'price-DESC' ? 'none' : 'block'} bg={'#6c14d0'} color={'white'} padding={1}>

                    <Link href={{
                        query: {
                            ...Object.fromEntries(searchParams.entries()),
                            orderBy: 'price-DESC'
                        }
                    }}>
                        <FaArrowDown
                            cursor={'pointer'}
                            size={13}
                        />
                    </Link>

                </Box>
                {children}
                <Box display={orderBy == 'price-ASC' ? 'none' : 'block'} bg={'#6c14d0'} color={'white'} padding={1}>
                    <Link href={{
                        query: {
                            ...Object.fromEntries(searchParams.entries()),
                            orderBy: 'price-ASC'
                        }
                    }}>
                        <FaArrowUp
                            cursor={'pointer'}
                            size={13}
                        />
                    </Link>
                </Box>
            </Flex>

        </>
    )
}

export default SortingArrows
