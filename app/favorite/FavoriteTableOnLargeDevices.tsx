import { Table } from "@chakra-ui/react";
import { Box } from "@chakra-ui/react";
import Image from "next/image";
import GoToProductDetailsBTN from "../products/GoToProductDetailsBTN";
import RemoveFromFavBTN from "./RemoveFromFavBTN";
import { Favorite } from "./page";

const FavoriteTableOnLargeDevices = ({ favoriteProducts }: { favoriteProducts: Favorite[] }) => {
    const columnHeaders = [
        { id: 0, label: "Image", color: "#6111bb", align: "start" as const },
        { id: 1, label: "Product", color: "#6111bb", align: "start" as const },
        { id: 2, label: "Price", color: "#6111bb", align: "start" as const },
        { id: 3, label: "Add To Cart", color: "#6111bb", align: "center" as const },
        { id: 4, label: "Remove", color: "#dc2626", align: "center" as const },
    ];

    return (
        <Box
            w="full"
            maxW="1200px"
            mx="auto"
            px={{ base: 3, sm: 4, md: 6, lg: 8 }}
            py={{ base: 2, sm: 3, md: 4 }}
        >
            <Box
                w="full"
                overflowX="auto"
                bg="white"
                borderWidth="1px"
                borderColor="purple.100"
                rounded="2xl"
                shadow="sm"
            >
                <Table.Root size="md" variant="outline" w="full" minW="640px">
                    <Table.Header bg="purple.50/80">
                        <Table.Row borderBottomWidth="1px" borderColor="purple.100">
                            {columnHeaders.map((item) => (
                                <Table.ColumnHeader
                                    key={item.id}
                                    py={{ sm: 3.5, md: 4, lg: 4.5 }}
                                    px={{ sm: 3, md: 5, lg: 6 }}
                                    fontSize={{ sm: "xs", md: "sm", lg: "md" }}
                                    fontWeight="bold"
                                    color={item.color}
                                    textAlign={item.align}
                                    whiteSpace="nowrap"
                                >
                                    {item.label}
                                </Table.ColumnHeader>
                            ))}
                        </Table.Row>
                    </Table.Header>

                    <Table.Body>
                        {favoriteProducts.map((favproduct) => {
                            const { image, name, price, id } = favproduct.favoriteProduct;

                            return (
                                <Table.Row
                                    key={favproduct.id}
                                    borderBottomWidth="1px"
                                    borderColor="purple.50"
                                    transition="background-color 0.15s ease"
                                    _hover={{ bg: "purple.50/40" }}
                                    _last={{ borderBottomWidth: "0" }}
                                >
                                    <Table.Cell
                                        py={{ sm: 3, md: 3.5, lg: 4 }}
                                        px={{ sm: 3, md: 5, lg: 6 }}
                                        verticalAlign="middle"
                                        w={{ sm: "84px", md: "104px", lg: "116px" }}
                                    >
                                        <Box
                                            boxSize={{ sm: "14", md: "16", lg: "20" }}
                                            rounded="xl"
                                            overflow="hidden"
                                            bg="purple.50"
                                            borderWidth="1px"
                                            borderColor="purple.100"
                                            flexShrink={0}
                                        >
                                            <Image
                                                src={image}
                                                width={80}
                                                height={80}
                                                alt="product img"
                                                style={{
                                                    width: "100%",
                                                    height: "100%",
                                                    objectFit: "cover",
                                                }}
                                            />
                                        </Box>
                                    </Table.Cell>

                                    <Table.Cell
                                        py={{ sm: 3, md: 3.5, lg: 4 }}
                                        px={{ sm: 3, md: 5, lg: 6 }}
                                        verticalAlign="middle"
                                        fontSize={{ sm: "sm", md: "md", lg: "md" }}
                                        fontWeight="semibold"
                                        color="gray.900"
                                        maxW={{ sm: "180px", md: "260px", lg: "380px" }}
                                    >
                                        <Box lineClamp={2}>{name}</Box>
                                    </Table.Cell>

                                    <Table.Cell
                                        py={{ sm: 3, md: 3.5, lg: 4 }}
                                        px={{ sm: 3, md: 5, lg: 6 }}
                                        verticalAlign="middle"
                                        fontSize={{ sm: "sm", md: "md", lg: "lg" }}
                                        fontWeight="bold"
                                        color="purple.700"
                                        whiteSpace="nowrap"
                                    >
                                        {price} $
                                    </Table.Cell>

                                    <Table.Cell
                                        py={{ sm: 3, md: 3.5, lg: 4 }}
                                        px={{ sm: 3, md: 5, lg: 6 }}
                                        verticalAlign="middle"
                                        textAlign="center"
                                        whiteSpace="nowrap"
                                    >
                                        <GoToProductDetailsBTN productId={id} />
                                    </Table.Cell>

                                    <Table.Cell
                                        py={{ sm: 3, md: 3.5, lg: 4 }}
                                        px={{ sm: 3, md: 5, lg: 6 }}
                                        verticalAlign="middle"
                                        textAlign="center"
                                        whiteSpace="nowrap"
                                    >
                                        <RemoveFromFavBTN favoriteProductId={favproduct.id} />
                                    </Table.Cell>
                                </Table.Row>
                            );
                        })}
                    </Table.Body>
                </Table.Root>
            </Box>
        </Box>
    );
};

export default FavoriteTableOnLargeDevices;
