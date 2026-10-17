"use client"

import {
    ActionBar,
    Button,
    Checkbox,
    Portal,
    Table,

} from "@chakra-ui/react"
import { product } from "@prisma/client"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import UnArchiveDialog from "./UnArchiveDialog"


const ArchiveTable = ({ arcivedProducts }: { arcivedProducts :product[]}) => {
    const [selection, setSelection] = useState<string[]>([])

    const hasSelection = selection.length > 0
    const indeterminate = hasSelection && selection.length < arcivedProducts.length

    const rows = arcivedProducts.map((item) => (
        <Table.Row
            key={item.name}
            data-selected={selection.includes(item.name) ? "" : undefined}
        >
            <Table.Cell>
                <Checkbox.Root
                    size="sm"
                    top="0.5"
                    aria-label="Select row"
                    checked={selection.includes(item.name)}
                    onCheckedChange={(changes) => {
                        setSelection((prev) =>
                            changes.checked
                                ? [...prev, item.name]
                                : selection.filter((name) => name !== item.name),
                        )
                    }}
                >
                    <Checkbox.HiddenInput />
                    <Checkbox.Control />
                </Checkbox.Root>
            </Table.Cell>
            <Table.Cell color={'#6c14d0'}>
                <Link href={'#'} title="More Information">
                    {item.name}
                </Link>
                </Table.Cell>
            <Table.Cell color={'#6c14d0'} display={{ base: 'none', md: 'table-cell' }}>
                <Image src={item.image} width={70} height={70} alt="product img"/>
            </Table.Cell>
            <Table.Cell color={'#6c14d0'} display={{ base: 'none', lg: 'table-cell' }} >{item.price} $</Table.Cell>
            <Table.Cell color={'#6c14d0'} display={{ base: 'none', sm: 'table-cell' }}>{item.archivedAt?.getDay() ? item.archivedAt?.getDate() + " / " + Number(item.archivedAt?.getMonth() + 1) + " / " + item.archivedAt?.getFullYear(): "Not Founded"}</Table.Cell>
            <Table.Cell>
                <UnArchiveDialog item={item}/>
                
            </Table.Cell>

        </Table.Row>
    ))

    return (
        <>
            <Table.Root>
                <Table.Header>
                    <Table.Row>
                        <Table.ColumnHeader w="6">
                            <Checkbox.Root
                                size="sm"
                                top="0.5"
                                aria-label="Select all rows"
                                checked={indeterminate ? "indeterminate" : selection.length > 0}
                                onCheckedChange={(changes) => {
                                    setSelection(
                                        changes.checked ? arcivedProducts.map((item) => item.name) : [],
                                    )
                                }}
                            >
                                <Checkbox.HiddenInput />
                                <Checkbox.Control />
                            </Checkbox.Root>
                        </Table.ColumnHeader>
                        <Table.ColumnHeader  fontWeight={'bold'}>Product</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'} display={{ base: 'none', md: 'table-cell' }}>Image</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'} display={{ base: 'none', lg: 'table-cell' }} >Price</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'} display={{ base: 'none', sm: 'table-cell' }}>Archived At</Table.ColumnHeader>
                        <Table.ColumnHeader fontWeight={'bold'} color={'red'} >Un Archived</Table.ColumnHeader>
                    </Table.Row>
                </Table.Header>
                <Table.Body>{rows}</Table.Body>
            </Table.Root>


            <ActionBar.Root open={hasSelection}>
                <Portal >
                    <ActionBar.Positioner zIndex={100}>
                        <ActionBar.Content bg={'#f4f4f5'} >
                            <ActionBar.SelectionTrigger bg={'white'} >
                                {selection.length} selected
                            </ActionBar.SelectionTrigger>
                            <ActionBar.Separator />
                            <Button color={'black'} bg={'white'} _hover={{ bg: 'red', color:'white'}}  variant="solid" size="sm">
                                    Delete From Archive ⌫
                                </Button>
                        </ActionBar.Content>
                    </ActionBar.Positioner>
                </Portal>
            </ActionBar.Root>
        </>
    )
}

export default ArchiveTable