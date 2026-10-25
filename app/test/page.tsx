'use client'
import React, { useState } from 'react';
import { Box, Card, Image, Text, Button, Stack, Table } from "@chakra-ui/react";

// بيانات وهمية للتجربة
const dummyFavorites = [
    {
        id: 1,
        product: {
            id: 101,
            name: "Nike Pro Shoe V17",
            price: 119.38,
            image: "https://via.placeholder.com/150", // صورة تجريبية
        }
    },
    {
        id: 2,
        product: {
            id: 102,
            name: "Nike Air Max Runner",
            price: 145.00,
            image: "https://via.placeholder.com/150",
        }
    }
];

export default function FavoritePage() {
    const [favorites, setFavorites] = useState(dummyFavorites);

    const handleRemove = (id: number) => {
        // محاكاة عملية الحذف من القائمة
        setFavorites(favorites.filter(fav => fav.id !== id));
    };

    return (
        <Box p={{ base: 4, md: 8 }} maxW="1200px" mx="auto">
            <Text fontSize="3xl" fontWeight="bold" mb={6} textAlign="center" color="purple.700">
                FAVORITE
            </Text>

            {favorites.length === 0 ? (
                <Text textAlign="center" color="gray.500">لا توجد منتجات في المفضلة حالياً.</Text>
            ) : (
                <>
                    {/* ================= 1. عرض الكروت للموبايل (تظهر فقط على الشاشات الصغيرة) ================= */}
                    <Stack display={{ base: "flex", md: "none" }} gap={4}>
                        {favorites.map((fav) => (
                            <Card.Root key={fav.id} p={4} direction="row" gap={4} alignItems="center" shadow="md" borderRadius="lg">
                                <Image
                                    src={fav.product.image}
                                    alt={fav.product.name}
                                    boxSize="80px"
                                    objectFit="cover"
                                    borderRadius="md"
                                />
                                <Box flex="1">
                                    <Text fontWeight="bold" fontSize="md">{fav.product.name}</Text>
                                    <Text color="gray.600" fontSize="sm" mb={3}>{fav.product.price} $</Text>

                                    {/* الأزرار */}
                                    <Stack direction="row" gap={2}>
                                        <Button size="sm" bg="purple.600" color="white" _hover={{ bg: "purple.700" }}>
                                            Add To Cart
                                        </Button>
                                        <Button size="sm" colorScheme="red" variant="outline" onClick={() => handleRemove(fav.id)}>
                                            Remove
                                        </Button>
                                    </Stack>
                                </Box>
                            </Card.Root>
                        ))}
                    </Stack>

                    {/* ================= 2. عرض الجدول للابتوب والشاشات الكبيرة (يختفي على الموبايل) ================= */}
                    <Box display={{ base: "none", md: "block" }} overflowX="auto" shadow="sm" borderWidth="1px" borderRadius="lg" p={4}>
                        <Table.Root>
                            <Table.Header>
                                <Table.Row>
                                    <Table.ColumnHeader>Image</Table.ColumnHeader>
                                    <Table.ColumnHeader>Product</Table.ColumnHeader>
                                    <Table.ColumnHeader>Price</Table.ColumnHeader>
                                    <Table.ColumnHeader>Add To Cart</Table.ColumnHeader>
                                    <Table.ColumnHeader>Remove</Table.ColumnHeader>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                {favorites.map((fav) => (
                                    <Table.Row key={fav.id}>
                                        <Table.Cell>
                                            <Image
                                                src={fav.product.image}
                                                alt={fav.product.name}
                                                boxSize="60px"
                                                objectFit="cover"
                                                borderRadius="md"
                                            />
                                        </Table.Cell>
                                        <Table.Cell fontWeight="medium">{fav.product.name}</Table.Cell>
                                        <Table.Cell>{fav.product.price} $</Table.Cell>
                                        <Table.Cell>
                                            <Button size="sm" bg="purple.600" color="white" _hover={{ bg: "purple.700" }}>
                                                Add To Cart
                                            </Button>
                                        </Table.Cell>
                                        <Table.Cell>
                                            <Button
                                                size="sm"
                                                bg={'white'}
                                                color={'red.500'}
                                                border="1px solid"
                                                borderColor="red.250"
                                                _hover={{ bg: 'red.50' }}
                                                onClick={() => handleRemove(fav.id)}
                                            >
                                                Remove
                                            </Button>
                                        </Table.Cell>
                                    </Table.Row>
                                ))}
                            </Table.Body>
                        </Table.Root>
                    </Box>
                </>
            )}
        </Box>
    );
}