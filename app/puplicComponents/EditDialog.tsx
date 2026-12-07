import { couponSchema } from "@/app/api/coupon/route"
import { Box, Button, Dialog, Field, Input, Portal, Spinner, Stack } from "@chakra-ui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { coupon, size } from "@prisma/client"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useRef, useState, } from "react"
import { useForm } from "react-hook-form"
import TextError from "@/app/puplicComponents/TextError"
import { sizesSchema } from "../api/sizes/route"
import z from 'zod'
import toast from "react-hot-toast"
import { useMutation, useQueryClient } from "@tanstack/react-query"

type DataType = "size" | "coupon"

type Item<T extends DataType> = T extends "size" ? size : coupon

interface Props<T extends DataType > {
    type: T,
    item: Item < T > 
}

const EditDialog = <T extends DataType>({type,item}:Props<T>) => {


    // for detect the actual item which we ant delete it :
    const [selectedItemId, setSelectedItemId] = useState(0)
    const router = useRouter()



    const editCoupon = (async (data: { couponId: number, data: { couponValue: string, discountedPercentage: number } }) => {
        const { couponId } = data
        await axios.patch(`/api/coupon/${couponId}`, data.data)
    })

     const editSize = (async (data:{sizeId:number,value: string}) => {
        const {sizeId,value} = data
         await axios.patch(`/api/sizes/${sizeId}`, { value })
     })

    const queryClient = useQueryClient()

    const { mutate: EditCoupon, isPending: editCouponPending } = useMutation({
        mutationFn: editCoupon,
        onSuccess: () => {
            toast.success('Coupon Edited Successfully !')
            queryClient.invalidateQueries({ queryKey: ['coupons'] })
            router.refresh()
        },
        onError: () => {
            toast.error('Failed To Edit Coupon')
        }
        

    })


    const { mutate: EditSize, isPending: editSizePending } = useMutation({
        mutationFn: editSize,
        onSuccess: () => {
            toast.success('Size Edited Successfully !')
            queryClient.invalidateQueries({ queryKey: ['sizes'] })
            router.refresh()
        },
        onError: () => {
            toast.error('Failed To Edit Size')
        }


    })



    const currentSchema = type=="size" ? sizesSchema : couponSchema

    const { register, handleSubmit, formState: { errors} } = useForm<z.infer<typeof currentSchema>>({ resolver: zodResolver(currentSchema) })
    const ref = useRef<HTMLInputElement | null>(null)


    return (
        <Dialog.Root initialFocusEl={() => ref.current}>
            <Dialog.Trigger asChild>
                <Button size={'xs'} bg={'blue'} color={'white'} _hover={{ color: "blue", bg: "white" }} >                                        {
                    ((editSizePending || editCouponPending) && (item.id == selectedItemId)) ?
                        "Edited...  "
                        :
                        "Edit"
                }
                    {((editSizePending || editCouponPending) && (item.id == selectedItemId)) && <Spinner size="sm" />}
                </Button>
            </Dialog.Trigger>
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <form onSubmit={handleSubmit( (data) => {
                        if(type=="coupon"){
                            // await axios.patch(`/api/coupon/${(item as coupon).id}`, { couponValue: (data as coupon).couponValue })
                            const { } = data
                            EditCoupon({ couponId: (item as coupon).id, data: { couponValue: (data as coupon).couponValue!, discountedPercentage: (data as coupon).discountedPercentage } })
                            // EditCoupon({ couponId: (item as coupon).id, couponValue: (data as coupon).couponValue !})
                        }
                        else if(type=="size"){
                            // await axios.patch(`/api/sizes/${(item as size).id}`, { couponValue: (data as size).value })
                            EditSize({ sizeId: (item as size).id, value: (data as size).value! })

                        }
                    })}>
                        <Dialog.Content>
                            <Dialog.Header>
                                <Dialog.Title>Edit {type == 'coupon' ? "Coupon" : "Size"}</Dialog.Title>
                            </Dialog.Header>
                            <Dialog.Body pb="4">
                                <Stack gap="4">
                                    <Field.Root>
                                        <Field.Label>Edited {type == 'coupon' ? "Coupon" : "Size"} Value</Field.Label>
                                        <Input {...register(type=="coupon"?'couponValue' : 'value')} defaultValue={type=='coupon' ?(item as coupon).couponValue||"" : (item as size).value || ""} placeholder="Edited Value" />
                                        <TextError>
                                            {type === "coupon"
                                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                                ? (errors as any).couponValue?.message
                                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                                : (errors as any).value?.message}
                                        </TextError>

                                        {type == 'coupon' &&
                                            <Box>
                                                <Field.Label>Edited Discounted Percentage Value</Field.Label>
                                                <Input {...register('discountedPercentage', { valueAsNumber: true })} defaultValue={ (item as coupon).discountedPercentage } placeholder="Edited Discounted Value" />
                                                <TextError>
                                                    {type === "coupon"
                                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                                        ? (errors as any).couponValue?.message
                                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                                        : (errors as any).value?.message}
                                                </TextError>
                                            </Box>
                                        }


                                    </Field.Root>
                                </Stack>
                            </Dialog.Body>
                            <Dialog.Footer>
                                <Dialog.ActionTrigger asChild>
                                    <Button className="cancel" variant="outline">Cancel</Button>
                                </Dialog.ActionTrigger>
                                <Dialog.ActionTrigger asChild>
                                    <Button
                                        size={'xs'}
                                        bg={'blue'}
                                        color={'white'}
                                        _hover={{ color: "blue", bg: "white" }}
                                        type="submit"
                                        onClick={() => setSelectedItemId(item.id)}
                                    >
                                        {
                                            ((editSizePending || editCouponPending) && (item.id == selectedItemId)) ?
                                                "Edited...  "
                                                :
                                                "Edit"
                                        }
                                        {((editSizePending || editCouponPending) && (item.id == selectedItemId)) && <Spinner size="sm" />}

                                    </Button>
                                </Dialog.ActionTrigger>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </form>

                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}

export default EditDialog;
