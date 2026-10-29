
"use client";
import {
    Box,
    Flex,
    Skeleton,
} from "@chakra-ui/react";
import MainTitle from "./MainTitle";

const TableSkeleton = ({ title }: { title: string }) => {
    return (
        <>
            <Box maxW="7xl" mx="auto" px={4} py={8}>
                <Flex justify="center" mb={10}>
                    <MainTitle title={title} />
                </Flex>

                <Box
                    gridColumn={{ md: "span 2" }}
                    borderWidth="1px"
                    borderRadius="lg"
                    p={4}
                    bg="white"
                    shadow="sm"
                >
                    <Flex display={{ base: "none", md: "flex" }} justify="space-between" pb={4} borderBottom="1px solid" borderColor="gray.100" mb={4}>
                        <Skeleton height="16px" width="40px" />
                        <Skeleton height="16px" width="60px" />
                        <Skeleton height="16px" width="40px" />
                        <Skeleton height="16px" width="30px" />
                        <Skeleton height="16px" width="50px" />
                        <Skeleton height="16px" width="40px" />
                    </Flex>

                    {[1, 2, 3].map((row) => (
                        <Flex
                            key={row}
                            direction={{ base: "column", md: "row" }}
                            align="center"
                            justify="space-between"
                            py={4}
                            borderBottom="1px solid"
                            borderColor="gray.100"
                            gap={4}
                        >
                            <Skeleton boxSize="60px" borderRadius="md" />
                            <Skeleton height="16px" width="100px" />
                            <Skeleton height="16px" width="50px" />
                            <Skeleton height="16px" width="30px" />
                            <Skeleton height="32px" width="50px" borderRadius="md" />
                            <Flex align="center" gap={4}>
                                <Skeleton height="16px" width="40px" />
                                <Skeleton height="28px" width="60px" borderRadius="md" />
                            </Flex>
                        </Flex>
                    ))}
                </Box>
            </Box>
        </>
    )
}

export default TableSkeleton
