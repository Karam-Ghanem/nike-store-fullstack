import {
    HStack,
    SimpleGrid,
    Skeleton,
    SkeletonCircle,
    SkeletonText,
    Stack,
} from "@chakra-ui/react"

const ProductGridSkeleton = ({ skeletonCount }: { skeletonCount :number}) => {

    const skeletonLength =[]
    for (let i = 0; i < skeletonCount;i++){
        skeletonLength[i]=i
    }

    return (
        <>
            <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }} gap={{base:6, sm: 4, md: 10 }} >
                {skeletonLength.map(item =>
                    <Stack key={item} gap="6" maxW="xs">
                        <Skeleton height={{base:'150px',md:'200px'}} />
                        <HStack width="full">
                            <SkeletonCircle size="10" />
                            <SkeletonText noOfLines={2} />
                        </HStack>
                    </Stack>
                )}
                
            </SimpleGrid>


        </>
    )

}

export default ProductGridSkeleton
