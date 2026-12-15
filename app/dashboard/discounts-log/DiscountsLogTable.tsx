import { Center, Table } from "@chakra-ui/react"
import ShowProductTableBTN from "@/app/myProfile/myOrders/[id]/ShowProductTableBTN"
import DeleteDiscountDialogBTN from "../discounts/DeleteDiscountDialogBTN"
import { Discount } from "./DiscountsLogPageComponent"
const DiscountsLogTable = ({ discounts }: { discounts: Discount[] }) => {
    return (
        <>
        <Center>
                <Table.Root size="sm" width={1000}>
                    <Table.Header >
                        <Table.Row >
                            <Table.ColumnHeader textAlign={'center'} color={'#6c14d0'} fontWeight={'bold'}>id</Table.ColumnHeader>
                            <Table.ColumnHeader textAlign={'center'} color={'#6c14d0'} fontWeight={'bold'}>At</Table.ColumnHeader>
                            <Table.ColumnHeader textAlign={'center'} color={'#6c14d0'} fontWeight={'bold'}>Discount Type</Table.ColumnHeader>
                            <Table.ColumnHeader textAlign={'center'} color={'#6c14d0'} fontWeight={'bold'}>Category</Table.ColumnHeader>
                            <Table.ColumnHeader textAlign={'center'} color={'#6c14d0'} fontWeight={'bold'} >Discount Percentage</Table.ColumnHeader>
                            <Table.ColumnHeader textAlign={'center'} color={'#6c14d0'} fontWeight={'bold'} >Discounted Products </Table.ColumnHeader>
                            <Table.ColumnHeader textAlign={'center'} color={'red'} fontWeight={'bold'}>Delete </Table.ColumnHeader>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        {discounts.map((discountProcess, index) => {
                            const { discountPercentage, discountType, id, createdAt, category } = discountProcess
                            return (
                                <Table.Row key={discountProcess.id}>
                                    <Table.Cell textAlign={'center'}>{index + 1}</Table.Cell>
                                    <Table.Cell textAlign={'center'}>
                                        {createdAt
                                            ? new Date(createdAt).toLocaleDateString('en-GB')
                                            : ""}

                                    </Table.Cell>
                                    <Table.Cell textAlign={'center'}>{discountType}</Table.Cell>
                                    <Table.Cell textAlign={'center'}>{category || '- - -'}</Table.Cell>
                                    <Table.Cell textAlign={'center'}>{discountPercentage} %</Table.Cell>
                                    <Table.Cell textAlign={'center'}>
                                        <ShowProductTableBTN discountProcessId={id} />
                                    </Table.Cell>
                                    <Table.Cell textAlign={'center'} >
                                        <DeleteDiscountDialogBTN discountProcessId={id} />
                                    </Table.Cell>
                                </Table.Row>
                            )
                        })}
                    </Table.Body>
                </Table.Root>
        </Center>

        </>
    )
}

export default DiscountsLogTable
