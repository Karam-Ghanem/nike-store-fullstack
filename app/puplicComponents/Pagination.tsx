"use client"
import { ButtonGroup, Center, IconButton, Pagination } from "@chakra-ui/react"
import { useRouter, useSearchParams } from "next/navigation"
import { LuChevronLeft, LuChevronRight } from "react-icons/lu"

interface Props {
    itemCount: number,
    pageSize: number,
}

const Pagenation = ({ itemCount, pageSize }: Props) => {
    const router = useRouter()
    const searchParams = useSearchParams()

    const rawPage = Number(searchParams.get("page") || "1")
    const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1

    const changePage = (newPage: number) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set("page", String(newPage))
        router.push(`?${params.toString()}`, { scroll: false })
    }

    return (
        <Center marginY={"50px"}>
            <Pagination.Root
                count={itemCount}
                pageSize={pageSize}
                page={currentPage}
                onPageChange={(details) => changePage(details.page)}
            >
                <ButtonGroup variant="ghost" size={{base:'xs',sm:'sm'}}>
                    <Pagination.PrevTrigger asChild>
                        <IconButton bg={"#eee"} _hover={{ bg: "#a800b7", color: "white" }}>
                            <LuChevronLeft />
                        </IconButton>
                    </Pagination.PrevTrigger>
                    <Pagination.Items
                
                        render={(page) => (
                            <IconButton
                            marginEnd={{base:-3,sm:'0'}}
                                bg={currentPage === page.value ? "#6c14d0" : ""}
                                color={currentPage === page.value ? "white" : ""}
                            >
                                {page.value}
                            </IconButton>
                        )}
                    />

                    <Pagination.NextTrigger asChild>
                        <IconButton bg={"#eee"} _hover={{ bg: "#a800b7", color: "white" }}>
                            <LuChevronRight />
                        </IconButton>
                    </Pagination.NextTrigger>
                </ButtonGroup>
            </Pagination.Root>
        </Center>
    )
}

export default Pagenation