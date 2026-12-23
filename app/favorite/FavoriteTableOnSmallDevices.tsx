import { Favorite } from "./page";
import { Box, Card, HStack, Image, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import RemoveFromFavBTN from "./RemoveFromFavBTN";
import GoToProductDetailsBTN from "../products/GoToProductDetailsBTN";

const FavoriteTableOnSmallDevices = ({ favoriteProducts }: { favoriteProducts: Favorite[] }) => {
    return (
        <SimpleGrid columns={1} gap={4}>
            {favoriteProducts.map((favproduct) => {
                const { image, name, price, id } = favproduct.favoriteProduct;

                return (
                    <Card.Root
                        key={favproduct.id}
                        bg="white"
                        borderWidth="1px"
                        borderColor="purple.100"
                        rounded="2xl"
                        overflow="hidden"
                        shadow="sm"
                        transition="all 0.2s"
                        _hover={{ borderColor: "purple.300", shadow: "md", transform: "translateY(-2px)" }}
                    >
                        <Card.Body p="3.5">
                            <HStack gap="3.5" align="center">
                                <Box
                                    boxSize="20"
                                    rounded="xl"
                                    overflow="hidden"
                                    bg="purple.50"
                                    flexShrink={0}
                                >
                                    <Image
                                        src={image}
                                        alt={name}
                                        w="full"
                                        h="full"
                                        objectFit="cover"
                                    />
                                </Box>

                                <VStack align="start" gap="1.5" flex="1" minW="0">
                                    <Card.Title
                                        fontSize="sm"
                                        fontWeight="semibold"
                                        color="gray.900"
                                        lineClamp={2}
                                        lineHeight="short"
                                    >
                                        {name}
                                    </Card.Title>
                                    <Text fontSize="md" fontWeight="bold" color="purple.700">
                                        {price} $
                                    </Text>
                                </VStack>
                            </HStack>
                        </Card.Body>

                        <Card.Footer
                            px="3.5"
                            py="2.5"
                            bg="purple.50/40"
                            borderTopWidth="1px"
                            borderColor="purple.100"
                            justifyContent="flex-end"
                            gap="2"
                        >
                            <GoToProductDetailsBTN productId={id} />
                            <RemoveFromFavBTN favoriteProductId={favproduct.id} />
                        </Card.Footer>
                    </Card.Root>
                );
            })}
        </SimpleGrid>
    );
};

export default FavoriteTableOnSmallDevices;
