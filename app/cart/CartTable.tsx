'use client'
import { Badge, Box, Table, Text } from "@chakra-ui/react";
import Image from "next/image";
import { Cart } from "./page";
import RemoveFromCartBTN from "./RemoveFromCartBTN";
import QuantityInputField from "./QuantityInputField";
import 'react-loading-skeleton/dist/skeleton.css'
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { getPriceAfterCoupon, USER } from "../puplicComponents/PriceComponent";

const CartTable = ({ productsCart }: { productsCart: Cart[] }) => {
    const ColumnHeaeder = [
        { id: 0, label: "Image", color: "#6111bb", align: "start" as const },
        { id: 1, label: "Product", color: "#6111bb", align: "start" as const },
        { id: 2, label: "Price", color: "#6111bb", align: "start" as const },
        { id: 3, label: "Size", color: "#6111bb", align: "center" as const },
        { id: 4, label: "Quantity", color: "#6111bb", align: "center" as const },
        { id: 5, label: "Total", color: "#6111bb", align: "start" as const },
        { id: 6, label: "Remove", color: "#dc2626", align: "center" as const },
    ];

    const { data: currentUser } = useQuery<USER>({
        queryKey: ['user'],
        queryFn: async () => await axios.get(`/api/users/currentUser`).then(res => res.data)
    });

    return (
        <Box
            w="full"
            overflowX="auto"
            bg="white"
            borderWidth="1px"
            borderColor="purple.100"
            rounded="2xl"
            shadow="sm"
        >
            <Table.Root size="sm" variant="outline" w="full">
                <Table.Header bg="purple.50/80">
                    <Table.Row height="56px" borderBottomWidth="1px" borderColor="purple.100">
                        {ColumnHeaeder.map((item) => (
                            <Table.ColumnHeader
                                key={item.id}
                                fontSize={{ md: 15, lg: 17 }}
                                paddingLeft={4}
                                paddingRight={4}
                                color={item.color}
                                fontWeight="bold"
                                textAlign={item.align}
                                whiteSpace="nowrap"
                            >
                                {item.label}
                            </Table.ColumnHeader>
                        ))}
                    </Table.Row>
                </Table.Header>

                <Table.Body>
                    {productsCart.map((proCart) => {
                        const { image, name, price, id } = proCart.productCart;

                        return (
                            <Table.Row
                                key={proCart.id}
                                borderBottomWidth="1px"
                                borderColor="purple.50"
                                transition="background-color 0.15s ease"
                                _hover={{ bg: "purple.50/40" }}
                                _last={{ borderBottomWidth: "0" }}
                            >
                                <Table.Cell paddingLeft={4} verticalAlign="middle" py={3}>
                                    <Box
                                        w="80px"
                                        h="80px"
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
                                    paddingLeft={4}
                                    verticalAlign="middle"
                                    fontWeight="semibold"
                                    color="gray.900"
                                >
                                    {name}
                                </Table.Cell>

                                <Table.Cell
                                    paddingLeft={4}
                                    verticalAlign="middle"
                                    fontWeight="bold"
                                    color="gray.800"
                                    whiteSpace="nowrap"
                                >
                                    {currentUser?.isUsedCoupon ? (
                                        <Text
                                            fontWeight="extrabold"
                                            color="purple.600"
                                            letterSpacing="tight"
                                            className="animate-bounce"
                                        >
                                            {getPriceAfterCoupon(currentUser, price)} $
                                        </Text>
                                    ) : (
                                        `${price} $`
                                    )}
                                </Table.Cell>

                                <Table.Cell verticalAlign="middle" textAlign="center" whiteSpace="nowrap">
                                    <Badge
                                        colorPalette="purple"
                                        variant="subtle"
                                        px={3}
                                        py={1}
                                        rounded="lg"
                                        fontWeight="bold"
                                    >
                                        {proCart.productStock.size.value}
                                    </Badge>
                                </Table.Cell>

                                <Table.Cell verticalAlign="middle" textAlign="center">
                                    <QuantityInputField proCart={proCart} productId={id} />
                                </Table.Cell>

                                <Table.Cell
                                    paddingLeft={4}
                                    verticalAlign="middle"
                                    fontWeight="bold"
                                    color="purple.700"
                                    whiteSpace="nowrap"
                                >
                                    {currentUser?.isUsedCoupon
                                        ? `${proCart.productQuantity * getPriceAfterCoupon(currentUser, price)} $`
                                        : `${proCart.productQuantity * price} $`}
                                </Table.Cell>

                                <Table.Cell verticalAlign="middle" textAlign="center">
                                    <RemoveFromCartBTN productCartId={proCart.id} />
                                </Table.Cell>
                            </Table.Row>
                        );
                    })}
                </Table.Body>
            </Table.Root>
        </Box>
    );
};

export default CartTable;
