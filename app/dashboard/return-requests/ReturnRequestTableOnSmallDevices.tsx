'use client'
import { Badge, Box, Card, Flex, HStack, SimpleGrid, Span, Text } from "@chakra-ui/react"
import { ReturnRequest } from "./page"
import ShowProductTableBTN from "@/app/myProfile/myOrders/[id]/ShowProductTableBTN"
import ChangeReturnRequestDialog from "./ChangeReturnRequestDialog"
import OrderStatusBadge from "@/app/myProfile/myOrders/[id]/OrderStatusBadge"

const ReturnRequestTableOnSmallDevices = ({
    returnRequests,
}: {
    returnRequests: ReturnRequest[]
}) => {
    return (
        <Box w="full" px={{ base: 2, sm: 4 }} mb={10}>
            <SimpleGrid columns={1} gap={5}>
                {returnRequests.map((returnRequest, index) => {
                    const isApproved = returnRequest.requestStatus === "APPROVED"
                    const isRejected = returnRequest.requestStatus === "REJECTED"
                    const isPending = returnRequest.requestStatus === "PENDING"
                    const formattedDate = returnRequest.createdAt
                        ? new Date(returnRequest.createdAt).toLocaleDateString("en-GB")
                        : ""

                    const borderColor = isApproved
                        ? "emerald.200"
                        : isRejected
                            ? "red.200"
                            : "purple.200"

                    const hoverBorderColor = isApproved
                        ? "emerald.300"
                        : isRejected
                            ? "red.300"
                            : "purple.300"

                    const badgePalette = isApproved
                        ? "green"
                        : isRejected
                            ? "red"
                            : "purple"

                    return (
                        <Card.Root
                            key={returnRequest.id}
                            w="full"
                            maxW="xl"
                            mx="auto"
                            overflow="hidden"
                            rounded="2xl"
                            borderWidth="1px"
                            borderColor={borderColor}
                            bg="white"
                            shadow="sm"
                            transition="all 0.25s ease"
                            _hover={{
                                borderColor: hoverBorderColor,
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
                                <HStack gap={2.5} minW={0}>
                                    <Badge
                                        bg="#6c14d0"
                                        color="white"
                                        rounded="full"
                                        px={2.5}
                                        py={0.5}
                                        fontSize="xs"
                                        fontWeight="bold"
                                    >
                                        #{index + 1}
                                    </Badge>
                                    <Box minW={0}>
                                        <Card.Title
                                            fontSize="md"
                                            fontWeight="bold"
                                            color="gray.900"
                                            lineClamp={1}
                                        >
                                            {returnRequest.user.name || "Customer"}
                                        </Card.Title>
                                        <Text fontSize="xs" color="purple.700" fontWeight="medium">
                                            Request #{returnRequest.id}
                                        </Text>
                                    </Box>
                                </HStack>

                                {(isApproved || isRejected) && (
                                    <Badge
                                        colorPalette={badgePalette}
                                        variant="subtle"
                                        rounded="full"
                                        px={3}
                                        py={1}
                                        fontSize="xs"
                                    >
                                        <OrderStatusBadge status={returnRequest.requestStatus} />
                                    </Badge>
                                )}
                            </Flex>

                            <Card.Body p={4}>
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
                                        <Span fontWeight="semibold" color="#6c14d0">
                                            Requested At:
                                        </Span>
                                    </Card.Description>
                                    <Span fontSize="sm" fontWeight="semibold" color="purple.900">
                                        {formattedDate}
                                    </Span>
                                </Flex>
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
                                <ShowProductTableBTN orderId={returnRequest.id} />
                                {isPending && (
                                    <ChangeReturnRequestDialog
                                        returnRequestId={returnRequest.id}
                                        requestStatus={returnRequest.requestStatus}
                                    />
                                )}
                            </Card.Footer>
                        </Card.Root>
                    )
                })}
            </SimpleGrid>
        </Box>
    )
}

export default ReturnRequestTableOnSmallDevices
