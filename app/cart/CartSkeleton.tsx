"use client";

import {
    Box,
    Flex,
    Grid,
    Skeleton,
    Stack
} from "@chakra-ui/react";
import MainTitle from "../puplicComponents/MainTitle";

export default function CartSkeleton() {
    return (
        <Box maxW="7xl" mx="auto" px={4} py={8}>
            <Flex justify="center" mb={10}>
                <MainTitle title="cart"/>
            </Flex>

            <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={8}>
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

                <Stack >
                    <Box borderWidth="1px" borderRadius="lg" p={6} bg="white" shadow="sm">
                        <Skeleton height="20px" width="120px" mb={6} />

                        <Stack >
                            <Flex justify="space-between">
                                <Skeleton height="16px" width="60px" />
                                <Skeleton height="16px" width="40px" />
                            </Flex>

                            <Flex justify="space-between">
                                <Skeleton height="16px" width="50px" />
                                <Skeleton height="16px" width="30px" />
                            </Flex>

                            <Flex justify="space-between" pt={2} borderTop="1px solid" borderColor="gray.100">
                                <Skeleton height="20px" width="50px" />
                                <Skeleton height="20px" width="60px" />
                            </Flex>

                            <Skeleton height="40px" width="100%" borderRadius="md" mt={2} />
                        </Stack>
                    </Box>

                    <Box borderWidth="1px" borderRadius="lg" p={6} bg="white" shadow="sm">
                        <Skeleton height="20px" width="100px" mb={2} />
                        <Skeleton height="12px" width="180px" mb={4} />

                        <Skeleton height="40px" width="100%" borderRadius="md" mb={4} />
                        <Skeleton height="36px" width="80px" borderRadius="md" />
                    </Box>
                </Stack>
            </Grid>
        </Box>
    );
}