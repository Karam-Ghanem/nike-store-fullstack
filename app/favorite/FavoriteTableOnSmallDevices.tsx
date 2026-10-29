import { Favorite } from "./page";
import { Avatar, Card, SimpleGrid } from "@chakra-ui/react"
import RemoveFromFavBTN from "./RemoveFromFavBTN";
import GoToProductDetailsBTN from "../products/GoToProductDetailsBTN";
const FavoriteTableOnSmallDevices = ({ favoriteProducts }: { favoriteProducts: Favorite[] }) => {
    return (
        <>
            <SimpleGrid columns={{ base: 1, sm: 2 }} gap={10}>
                {favoriteProducts.map(favproduct => {
                    const { image, name, price, id } = favproduct.favoriteProduct;

                    return (
                        <Card.Root key={favproduct.id} marginBottom={5}>
                            <Card.Body gap="2">
                                <Avatar.Root size="lg" shape="rounded">
                                    <Avatar.Image src={image} />
                                    <Avatar.Fallback name="product img" />
                                </Avatar.Root>
                                <Card.Title fontSize={14} mt="2">{name}</Card.Title>
                                <Card.Description>
                                    {price} $
                                </Card.Description>
                            </Card.Body>
                            <Card.Footer justifyContent="flex-end">
                                <GoToProductDetailsBTN productId={id} />
                                <RemoveFromFavBTN favoriteProductId={favproduct.id} />
                            </Card.Footer>
                        </Card.Root>
                    )
                })}
            </SimpleGrid>

        </>
    )
}

export default FavoriteTableOnSmallDevices
