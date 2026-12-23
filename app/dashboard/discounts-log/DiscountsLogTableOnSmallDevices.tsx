'use client'
import { Badge, Box, Card, Flex, HStack, SimpleGrid, Span, Text } from "@chakra-ui/react"
import { useSession } from "next-auth/react"
import ShowProductTableBTN from "@/app/myProfile/myOrders/[id]/ShowProductTableBTN"
import DeleteDiscountDialogBTN from "../discounts/DeleteDiscountDialogBTN"
import { Discount } from "./DiscountsLogPageComponent"

const DiscountsLogTableOnSmallDevices = ({ discounts }: { discounts: Discount[] }) => {
    const { data: session } = useSession()

    return (
        <Box w="full" px={{ base: 2, sm: 4 }} mb={10}>
            <SimpleGrid columns={1} gap={5}>
                {discounts!.map((discountProcess) => {
                    const formattedDate = discountProcess.createdAt
                        ? new Date(discountProcess.createdAt).toLocaleDateString("en-GB")
                        : ""

                    return (
                        <Card.Root
                            key={discountProcess.id}
                            w="full"
                            maxW="xl"
                            mx="auto"
                            overflow="hidden"
                            rounded="2xl"
                            borderWidth="1px"
                            borderColor="purple.200"
                            bg="white"
                            shadow="sm"
                            transition="all 0.25s ease"
                            _hover={{
                                borderColor: "purple.300",
                                shadow: "lg",
                                transform: "translateY(-2px)",
                            }}
                        >
                            <Flex
                                px={4}
                                py={3}
                                bgGradient="to-r"
                                gradientFrom="purple.100"
                                gradientVia="purple.50"
                                gradientTo="pink.50"
                                borderBottomWidth="1px"
                                borderColor="purple.100"
                                align="center"
                                justify="space-between"
                                gap={2}
                                flexWrap="wrap"
                            >
                                <Box minW={0}>
                                    <Card.Title fontSize="md" fontWeight="bold" color="gray.900" lineClamp={1}>
                                        {session?.user?.name || "Admin"}
                                    </Card.Title>
                                    <Text fontSize="xs" color="purple.700" fontWeight="medium">
                                        Discount #{discountProcess.id}
                                    </Text>
                                </Box>

                                <Badge
                                    bg="#6c14d0"
                                    color="white"
                                    rounded="full"
                                    px={3}
                                    py={1}
                                    fontSize="xs"
                                    fontWeight="bold"
                                >
                                    {discountProcess.discountPercentage}%
                                </Badge>
                            </Flex>

                            <Card.Body p={4} gap={3.5}>
                                <Flex
                                    p={3}
                                    rounded="xl"
                                    bg="purple.50/50"
                                    borderWidth="1px"
                                    borderColor="purple.100"
                                    justify="space-between"
                                    align="center"
                                    gap={2}
                                >
                                    <Card.Description fontSize="sm" color="gray.700">
                                        <Span fontWeight="bold" color="#6c14d0">
                                            Added At:
                                        </Span>
                                    </Card.Description>
                                    <Span fontSize="sm" fontWeight="semibold" color="purple.900">
                                        {formattedDate}
                                    </Span>
                                </Flex>

                                <HStack gap={2} flexWrap="wrap">
                                    <Badge
                                        colorPalette="purple"
                                        variant="subtle"
                                        rounded="lg"
                                        px={3}
                                        py={1}
                                        fontSize="xs"
                                        color="#6c14d0"
                                    >
                                        type: {discountProcess.discountType}
                                    </Badge>
                                    <Badge
                                        colorPalette="purple"
                                        variant="solid"
                                        bg="#6c14d0"
                                        color="white"
                                        rounded="lg"
                                        px={3}
                                        py={1}
                                        fontSize="xs"
                                        fontWeight="bold"
                                    >
                                        percent: {discountProcess.discountPercentage} %
                                    </Badge>
                                </HStack>
                            </Card.Body>

                            <Card.Footer
                                px={4}
                                py={3}
                                bg="purple.50/40"
                                borderTopWidth="1px"
                                borderColor="purple.100"
                                justifyContent="flex-end"
                                gap={2}
                                flexWrap="wrap"
                            >
                                <ShowProductTableBTN discountProcessId={discountProcess.id} />
                                <DeleteDiscountDialogBTN discountProcessId={discountProcess.id} />
                            </Card.Footer>
                        </Card.Root>
                    )
                })}
            </SimpleGrid>
        </Box>
    )
}

export default DiscountsLogTableOnSmallDevices
