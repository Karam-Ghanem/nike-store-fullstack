"use client"
import { ButtonGroup, Center, Flex, IconButton, Pagination } from "@chakra-ui/react"
import {  useRouter, useSearchParams } from "next/navigation"
import { LuChevronLeft, LuChevronRight, LuChevronsLeft, LuChevronsRight } from "react-icons/lu"

interface Props {
    itemCount: number,
    pageSize: number,
}
const Pagenation = ({ itemCount, pageSize }: Props) => {

    const router = useRouter()
    const searchParams = useSearchParams()
    const currentPage = searchParams.get('page')||''

 


    return (
        <Center marginY={'50px'}>
            <Pagination.Root count={itemCount} pageSize={pageSize} defaultPage={0} onPageChange={(newPage) => {
                const params = new URLSearchParams(searchParams.toString())
                params.set("page", String(newPage.page))
                router.push(`?${params.toString()}`, { scroll: false })
            }
            }>
                <ButtonGroup variant="ghost" size="sm">
                    {/* <Flex marginRight={10}> */}
                    {/* <IconButton _hover={{ bg: '#a800b7', color: 'white' }} onClick={()=>onPageChange(1)}>
                            <LuChevronsLeft />
                        </IconButton> */}
                    <Pagination.PrevTrigger asChild>
                        <IconButton bg={'#eee'} _hover={{ bg: '#a800b7', color: 'white' }}>
                            <LuChevronLeft />
                        </IconButton>
                    </Pagination.PrevTrigger>
                    {/* </Flex> */}

                    <Pagination.Items
                        render={(page) => {
                            return (
                                <IconButton bg={currentPage==page.value.toString() ? '#6c14d0':''} color={currentPage==page.value.toString() ? 'white' : ''} >
                                    {page.value}
                                </IconButton>
                            )
                        }}
                    />
                    {/* <Flex marginLeft={10}> */}
                    <Pagination.NextTrigger asChild>
                        <IconButton bg={'#eee'} _hover={{ bg: '#a800b7', color: 'white' }}>
                            <LuChevronRight />
                        </IconButton>
                    </Pagination.NextTrigger>
                    {/* <IconButton _hover={{ bg: '#a800b7', color: 'white' }}>
                            <LuChevronsRight />
                        </IconButton> */}
                    {/* </Flex> */}
                </ButtonGroup>
            </Pagination.Root>
        </Center>

    )
}

export default Pagenation