import { Table } from "@chakra-ui/react";
import Image from "next/image";
import GoToProductDetailsBTN from "../products/GoToProductDetailsBTN";
import RemoveFromFavBTN from "./RemoveFromFavBTN";
import { Favorite } from "./page";

const FavoriteTableOnLargeDevices = ({ favoriteProducts }: { favoriteProducts: Favorite[] }) => {

    const ColumnHeaeder = [
        { id: 0, label: "Image", color: "#6111bb" },
        { id: 1, label: "Product", color: "#6111bb" },
        { id: 2, label: "Price", color: "#6111bb" },
        { id: 3, label: "Add To Cart", color: "#6111bb" },
        { id: 4, label: "Remove", color: "red" },
    ]
    return (
        <>
            <Table.Root size="sm" variant="outline">
                <Table.ColumnGroup>
                    <Table.Column />
                </Table.ColumnGroup>
                <Table.Header>
                    <Table.Row height={100}>
                        {ColumnHeaeder.map(item =>
                            <Table.ColumnHeader key={item.id} fontSize={{ md: 15, lg: 17 }} paddingLeft={8} color={item.color} fontWeight={'bold'}>{item.label}</Table.ColumnHeader>
                        )}
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {favoriteProducts.map((favproduct) => {
                        const { image, name, price, id } = favproduct.favoriteProduct;
                        return (
                            <Table.Row key={favproduct.id}>
                                <Table.Cell><Image src={image} width={80} height={80} alt="product img" /></Table.Cell>
                                <Table.Cell fontWeight={'bold'}>{name}</Table.Cell>
                                <Table.Cell fontWeight={'bold'}>{price} $</Table.Cell>
                                <Table.Cell>
                                    <GoToProductDetailsBTN productId={id} />
                                </Table.Cell>
                                <Table.Cell>
                                    <RemoveFromFavBTN favoriteProductId={favproduct.id} />
                                </Table.Cell>
                            </Table.Row>
                        );
                    })}
                </Table.Body>
            </Table.Root>
        </>
    )
}

export default FavoriteTableOnLargeDevices
