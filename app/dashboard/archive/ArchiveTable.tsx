"use client"

import { Box, Table } from "@chakra-ui/react"
import { product } from "@prisma/client"
import Image from "next/image"
import Link from "next/link"
import UnArchiveDialog from "./UnArchiveDialog"

const ArchiveTable = ({ arcivedProducts }: { arcivedProducts: product[] }) => {
    const rows = arcivedProducts!.map((item) => (
        <Table.Row
            key={item.id ?? item.name}
            bg="white"
            transition="background-color 0.2s ease"
            _hover={{ bg: "purple.50/70" }}
        >
            <Table.Cell color="#6c14d0" display={{ base: "none", md: "table-cell" }}>
                <Box
                    w="56px"
                    h="56px"
                    rounded="xl"
                    overflow="hidden"
                    bg="purple.50"
                    borderWidth="1px"
                    borderColor="purple.100"
                    p="1"
                >
                    <Image
                        src={item.image}
                        width={70}
                        height={70}
                        alt="product img"
                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                </Box>
            </Table.Cell>
            <Table.Cell color="#6c14d0" fontWeight="semibold">
                <Link href="#" title="More Information">
                    {item.name}
                </Link>
            </Table.Cell>
            <Table.Cell color="#6c14d0" fontWeight="medium" display={{ base: "none", lg: "table-cell" }}>
                {item.price} $
            </Table.Cell>
            <Table.Cell color="gray.600" display={{ base: "none", sm: "table-cell" }}>
                {item.createdAt
                    ? new Date(item.createdAt).toLocaleDateString("en-GB")
                    : ""}
            </Table.Cell>
            <Table.Cell>
                <UnArchiveDialog item={item} />
            </Table.Cell>
        </Table.Row>
    ))

    return (
        <Box
            w="full"
            overflowX="auto"
            rounded="2xl"
            borderWidth="1px"
            borderColor="purple.200"
            bg="white"
            shadow="sm"
        >
            <Table.Root>
                <Table.Header>
                    <Table.Row
                        bgGradient="to-r"
                        gradientFrom="purple.100"
                        gradientVia="purple.50"
                        gradientTo="pink.50"
                    >
                        <Table.ColumnHeader
                            fontWeight="bold"
                            color="purple.900"
                            display={{ base: "none", md: "table-cell" }}
                        >
                            Image
                        </Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight="bold" color="purple.900">
                            Product
                        </Table.ColumnHeader>
                        <Table.ColumnHeader
                            fontWeight="bold"
                            color="purple.900"
                            display={{ base: "none", lg: "table-cell" }}
                        >
                            Price
                        </Table.ColumnHeader>
                        <Table.ColumnHeader
                            fontWeight="bold"
                            color="purple.900"
                            display={{ base: "none", sm: "table-cell" }}
                        >
                            Archived At
                        </Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight="bold" color="red.600">
                            Un Archived
                        </Table.ColumnHeader>
                    </Table.Row>
                </Table.Header>
                <Table.Body>{rows}</Table.Body>
            </Table.Root>
        </Box>
    )
}

export default ArchiveTable
