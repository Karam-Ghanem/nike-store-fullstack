"use client";

import { Box, Flex, HStack, Skeleton } from "@chakra-ui/react";
import MainTitle from "./MainTitle";

export default function SmallTableSkeleton({title}:{title:string} ){
    return (
        <>
            <MainTitle title={title}/>
            <Box  mx="auto" px={4} py={8}>
                <Flex justify={'center'} mb={10}>
                    <Box w="100%"  borderWidth="1px" borderRadius="md" overflow="hidden" shadow="sm" bg="white">
                        <Flex bg={'#f6f6f6'} p={5} justify={'center'}>
                            <Skeleton height="35px" width="140px" borderRadius="md" />
                        </Flex>

                        <Box>
                            {[1, 2, 3, 4].map((item) => (
                                <Box key={item} p={4} borderBottom="1px solid" borderColor="gray.100">
                                    <HStack justifyContent={'space-between'} align="center">
                                        <Skeleton height="30px" width="70px" borderRadius="md" />
                                        <Skeleton height="20px" width="60px" borderRadius="md" />
                                        <Skeleton height="28px" width="60px" borderRadius="md" />
                                    </HStack>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Flex>

                <Flex marginY={{ base: 0, sm: 10 }} justifyContent={'center'}>
                    <Box bg={'#f6f6f6'} w="100%" maxW="800px" padding={{ base: 6, md: 10 }} borderRadius="md" shadow="sm">
                        <Box>
                            <Skeleton height="45px" width="100%" borderRadius="md" mb={4} />
                            <Skeleton height="32px" width="90px" borderRadius="md" />
                        </Box>
                    </Box>
                </Flex>
            </Box>
        </>
    );
}