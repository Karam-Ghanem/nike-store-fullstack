'use client'
import { Button, Spinner, Text } from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import toast from "react-hot-toast"
import { Product } from "../products/ProductsData"
import axios from "axios"

const ArchiveProductBTN = ({ product }: { product: Product }) => {
    const [archivedProductId, setArchivedProductId] = useState(0)
    const archiveProduct = (async (product: Product) => await axios.patch('/api/products/' + product.id + '/archive', { isArchived: true, archivedAt: new Date() }))


    const queryClient = useQueryClient()

    const { mutate: ArchiveProduct, isPending: archivingIsPending } = useMutation({
        mutationFn: archiveProduct,
        onSuccess: () => {
            toast.success('Archived successfully !')
            queryClient.invalidateQueries({ queryKey: ['products'] })
        },
        onError: () => {
            toast.error("Archiving failed")
        }
    })

    const existInCart = (product: Product) => {
        if (product.carts!.find(productCart => productCart.productId == product.id)?.id)
            return true
        return false
    }

    return (
        <>{existInCart(product) ?
            <Text
                cursor={'disabled'}
                color={'red'}>
                Exist in Cart
            </Text>
            :
            <Button
                variant="solid"
                bg={'#D97706'}
                onClick={() => {
                    ArchiveProduct(product)
                    setArchivedProductId(product.id)
                }}
            >

                {
                    (archivingIsPending && (archivedProductId == product.id)) ?
                        "Archiving...  "
                        :
                        "Archive Product"
                }
                {(archivingIsPending && (archivedProductId == product.id)) && <Spinner size="sm" />}
            </Button>}

        </>
    )
}

export default ArchiveProductBTN
