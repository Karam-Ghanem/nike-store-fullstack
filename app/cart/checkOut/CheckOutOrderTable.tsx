import { Badge, Table } from "@chakra-ui/react"
import { Cart } from "../page"
import OrderStatusBadge from "@/app/myProfile/myOrders/[id]/OrderStatusBadge"

const CheckOutOrderTable = ({ productsCart, setTotalAmount }: { productsCart?: Cart[], setTotalAmount?: (totalAmount: number) => void }) => {

    const getTotalAmount = (productsCart: Cart[]) => {

        const totalAmount = productsCart.reduce((total, product) => total + product.productCart.price * product.productQuantity, 0)
        if (setTotalAmount) {
            setTotalAmount(totalAmount)
        }
        return totalAmount
    }



    return (
        <>
            <Table.Root size="sm" variant="outline">
                <Table.ColumnGroup>
                    <Table.Column />
                    <Table.Column />
                    <Table.Column />
                </Table.ColumnGroup>
                <Table.Header>
                    <Table.Row>
                        <Table.ColumnHeader fontWeight={'bold'} >Order</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'}>Size</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'} >Quantity</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'}>Price</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'}>Status</Table.ColumnHeader>
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {productsCart!.map((productCart) => {
                        const { name, price } = productCart.productCart
                        return (
                            <Table.Row key={productCart.id}>
                                <Table.Cell>{name}</Table.Cell>
                                <Table.Cell>{productCart.productStock.size.value}</Table.Cell>
                                <Table.Cell textAlign={'center'} >{productCart.productQuantity}</Table.Cell>
                                <Table.Cell >{price} $</Table.Cell>
                                <Table.Cell title="Click Check Out To Confirm Your Orde"><OrderStatusBadge status={'NOT CONFIRM'}/></Table.Cell>
                            </Table.Row>
                        )
                    })}
                </Table.Body>
                <Table.Footer >
                    <Table.Row>
                        <Table.Cell fontWeight={'bold'}>Total</Table.Cell>
                        <Table.Cell />
                        <Table.Cell />
                        <Table.Cell fontWeight={'bold'}>{getTotalAmount(productsCart!)} $</Table.Cell>
                    </Table.Row>
                </Table.Footer>
            </Table.Root>
        </>
    )
}
export default CheckOutOrderTable
