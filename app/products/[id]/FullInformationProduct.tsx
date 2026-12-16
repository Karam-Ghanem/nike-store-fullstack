'use client'
import { Alert, Box, Button, Flex, Input, SimpleGrid, Text, VStack } from "@chakra-ui/react"
import Image from "next/image"
import { useState } from "react"
import { User } from "@prisma/client"
import AddToCartBTN from "./AddToCartBTN"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { Product } from "../ProductsData"
import { Cart } from "@/app/cart/page"
import PriceAfterCoupon from "@/app/puplicComponents/PriceAfterCoupon"
import { getPriceAfterCoupon, USER } from "@/app/puplicComponents/PriceComponent"

const FullInformationProduct = ({ currentProduct, productsCart }: { currentProduct: Product, productsCart: Cart[] }) => {
    const [selectedProductStockId, setSelectedProductStockId] = useState(0)
    const [chosenQuantity, setChosenQuantity] = useState(0)
    const [isEnoughQuantity,setIsEnoughQuantity] = useState(true)
    // const currentProductCartQuantity = productsCart.find(productCart=>productCart.productStockId==selectedProductStockId)?.productQuantity ||0
    const currentProductCartQuantity = productsCart.find(pr=>pr.productStock.id==selectedProductStockId)?.productQuantity||0


    const { data: currentUser } = useQuery<USER>({
        queryKey: ['user'],
        queryFn: async () => await axios.get(`/api/users/currentUser`).then(res => res.data)
    })
    return (
        <>
            <Box className="Full Information">
                <SimpleGrid columns={{base:1,md:2}} gap={10}>
                    <Box className="img">
                        <Image src={currentProduct?.image || "/fallback-image.jpg"} width={400} height={400} alt="product img" />
                    </Box>
                    <VStack justifyContent={'space-between'} alignItems={'start'} className="Information">
                        <Text color={'#a800b7'} fontWeight={'bold'} fontSize={30}>{currentProduct?.name}</Text>
                        <Text bg={'#7008e7'} color={'white'} padding={2} borderRadius={5} fontSize={18}>{currentProduct?.category}</Text>
                        <Text bg={'#7008e7'} color={'white'} padding={2} borderRadius={5} fontSize={18}>{currentProduct?.gender}</Text>
                        
                            {currentUser?.isUsedCoupon ?
                                <Text
                                    textStyle="2xl"
                                    fontWeight="extrabold"
                                    color="purple.600"
                                    letterSpacing="tight"
                                    mt="2"
                                    className="animate-bounce"
                                >
                                    <PriceAfterCoupon priceAfterCoupon={getPriceAfterCoupon(currentUser,currentProduct.price)} />
                                </Text>
                             :
                             <Text bg={'#7008e7'} color={'white'} padding={2} borderRadius={5} fontSize={18}>
                                {currentProduct?.price} $
                             </Text>
                              }
                            
                             
                        <Text bg={'#7008e7'} color={'white'} padding={2} borderRadius={5} fontSize={14}>{currentProduct?.description}</Text>
                        <Box>
                            {currentProduct.stocks!.map(stock =>
                                <Button
                                    bg={selectedProductStockId == stock.id ? "#a800b7" : '#f3f1f1'}
                                    color={selectedProductStockId == stock.id ? "white" : 'black'}
                                    marginRight={3} marginBottom={2} key={stock.id}
                                    onClick={() => {
                                        setSelectedProductStockId(stock.id)
                                        setChosenQuantity(0)
                                        setIsEnoughQuantity(true)
                                    }}
                                >
                                    {stock.size.value}
                                </Button>
                            )}
                        </Box>
                        {/* stocks */}
                        <Flex className="quantities" flexDir={{base:'column',md:'row'}}  marginTop={5}>
                            <Text marginBottom={5}>Chose Quantity : </Text>
                            <Box>
                                <Input
                                    value={chosenQuantity}
                                    onChange={(chosenQ) =>{
                                    if (currentProduct.stocks!.find(stock => stock.id == selectedProductStockId)){
                                        if (Number(chosenQ.target.value) +currentProductCartQuantity > (currentProduct.stocks!.find(stock => stock.id == selectedProductStockId)?.quantity || 1) )
                                            setIsEnoughQuantity(false)
                                        else{
                                            setIsEnoughQuantity(true)
                                        }
                                    }
                                    setChosenQuantity(Number(chosenQ.target.value))
                                    }}
                                    border={'1px solid #a800b7'}
                                    type="number"
                                    placeholder="quantity"
                                    min={0}
                                    // defaultValue={0}
                                    disabled={selectedProductStockId != 0 ? false : true}
                                    max={currentProduct.stocks!.find(stock => stock.id == selectedProductStockId)?.quantity}
                                />
                            </Box>
                        </Flex>
                        {!isEnoughQuantity && <Box className="Warnning Message For Quantity">
                            <Alert.Root status="error">
                                <Alert.Indicator />
                                <Alert.Content>
                                    <Alert.Title>Invalid Quantity</Alert.Title>
                                    <Alert.Description>
                                        The requested quantity exceeds our current stock availability.
                                    </Alert.Description>
                                </Alert.Content>
                            </Alert.Root>
                        </Box>
                        }
                        <AddToCartBTN chosenQuantity={chosenQuantity} currentProduct={currentProduct} isEnoughQuantity={isEnoughQuantity} selectedProductStockId={selectedProductStockId} setChosenQuantity={(newQuantity)=>setChosenQuantity(newQuantity)}/>

                    </VStack>
                </SimpleGrid>
            </Box>
        </>
    )
}

export default FullInformationProduct
