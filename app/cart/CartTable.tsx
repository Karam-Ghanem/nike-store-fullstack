'use client'
import { Table} from "@chakra-ui/react";
import Image from "next/image";
import { Cart } from "./page";
import RemoveFromCartBTN from "./RemoveFromCartBTN";
import QuantityInputField from "./QuantityInputField";
import 'react-loading-skeleton/dist/skeleton.css'
const CartTable = ({ productsCart }: { productsCart: Cart[] }) => {
    const ColumnHeaeder = [
        { id: 0, label: "Image", color: "#6111bb" },
        { id: 1, label: "Product", color: "#6111bb" },
        { id: 2, label: "Price", color: "#6111bb" },
        { id: 3, label: "Size", color: "#6111bb" },
        { id: 4, label: "Quantity", color: "#6111bb" },
        { id: 5, label: "Total", color: "#6111bb" },
        { id: 6, label: "Remove", color: "red" },
    ]


    return (
        <>
            <Table.Root size="sm" variant="outline" >
                <Table.ColumnGroup>
                    <Table.Column />
                </Table.ColumnGroup>
                <Table.Header>
                    <Table.Row height={100}>
                        {ColumnHeaeder.map(item =>
                            <Table.ColumnHeader key={item.id} fontSize={{ md: 15, lg: 17 }} paddingLeft={4} color={item.color} fontWeight={'bold'}>{item.label}</Table.ColumnHeader>
                        )}
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {productsCart.map((proCart) => {
                        const { image, name, price,id } = proCart.productCart
                        return (
                            <Table.Row key={proCart.id}>
                                <Table.Cell>{<Image src={image} width={80} height={80} alt="product img" />}</Table.Cell>
                                <Table.Cell fontWeight={'bold'}>{name}</Table.Cell>
                                <Table.Cell fontWeight={'bold'}>{ price+" $"} </Table.Cell>
                                <Table.Cell fontWeight={'bold'}>{proCart.productStock.size.value} </Table.Cell>
                                <Table.Cell>
                                    <QuantityInputField proCart={proCart} productId={id}/>
                                </Table.Cell>
                                <Table.Cell fontWeight={'bold'}>
                                    {proCart.productQuantity * price +" $"} 
                                </Table.Cell>
                                <Table.Cell fontWeight={'bold'}>
                                    <RemoveFromCartBTN productCartId={proCart.id} />
                                </Table.Cell>
                            </Table.Row>
                        );
                    })}
                </Table.Body>
            </Table.Root>
        </>
    )
}

export default CartTable
