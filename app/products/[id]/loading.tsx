import MainTitle from '@/app/puplicComponents/MainTitle'
import { Badge, Box, Flex, SimpleGrid, Skeleton, SkeletonText, VStack } from '@chakra-ui/react'
import React from 'react'
import ProductGridSkeleton from '../ProductGridSkeleton'

const ProductDetailsSkeleton = () => {
    return (
        <Box className="Full Information">
            <SimpleGrid columns={{ base: 1, md: 2 }} gap={10}>
                <Box className="img">
                    <Skeleton height="200px" />
                </Box>
                <VStack
                    justifyContent={'space-between'} alignItems={'start'} className="Information">
                    <SkeletonText noOfLines={1} gap="4" />
                    <Skeleton asChild loading={true}>
                        <Badge>category</Badge>
                    </Skeleton>
                    <Skeleton asChild loading={true}>
                        <Badge>gender</Badge>
                    </Skeleton>
                    <SkeletonText noOfLines={1} gap="4" />
                    <Box>
                        <Skeleton asChild loading={true}>
                            <Badge>BTN</Badge>
                        </Skeleton>
                    </Box>
                    {/* stocks */}
                    <Flex className="quantities" flexDir={{ base: 'column', md: 'row' }} marginTop={5}>
                        <Skeleton asChild loading={true}>
                            <Badge>Chose Quantity</Badge>
                        </Skeleton>
                        <Box>
                            <SkeletonText noOfLines={3} gap="4" />
                        </Box>
                    </Flex>
                    <Skeleton asChild loading={true}>
                        <Badge>BTN</Badge>
                    </Skeleton>
                </VStack>
            </SimpleGrid>
            <MainTitle title='related products'/>
            <ProductGridSkeleton skeletonCount={5}/>
        </Box>
        
    )
}

export default ProductDetailsSkeleton
