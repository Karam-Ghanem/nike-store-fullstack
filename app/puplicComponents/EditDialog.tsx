import { couponSchema } from "@/app/api/coupon/route"
import { Button, Dialog, Field, Input, Portal, Stack } from "@chakra-ui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { coupon, size } from "@prisma/client"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useRef, } from "react"
import { useForm } from "react-hook-form"
import TextError from "@/app/puplicComponents/TextError"
import { sizesSchema } from "../api/sizes/route"
import z from 'zod'

type DataType = "size" | "coupon"

type Item<T extends DataType> = T extends "size" ? size : coupon

interface Props<T extends DataType > {
    type: T,
    item: Item < T > 
}

const EditDialog = <T extends DataType>({type,item}:Props<T>) => {
    const currentSchema = type=="size" ? sizesSchema : couponSchema

    const router = useRouter()
    const { register, handleSubmit, formState: { errors} } = useForm<z.infer<typeof currentSchema>>({ resolver: zodResolver(currentSchema) })
    const ref = useRef<HTMLInputElement | null>(null)


    return (
        <Dialog.Root initialFocusEl={() => ref.current}>
            <Dialog.Trigger asChild>
                <Button size={'xs'} bg={'blue'} color={'white'} _hover={{ color: "blue", bg: "white" }} >Edit</Button>
            </Dialog.Trigger>
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <form onSubmit={handleSubmit(async (data) => {
                        if(type=="coupon"){
                            await axios.patch(`/api/coupon/${(item as coupon).id}`, { couponValue: (data as coupon).couponValue })
                        }
                        else if(type=="size"){
                            await axios.patch(`/api/sizes/${(item as size).id}`, { couponValue: (data as size).value })

                        }
                        router.refresh()
                    })}>
                        <Dialog.Content>
                            <Dialog.Header>
                                <Dialog.Title>Edit Coupon</Dialog.Title>
                            </Dialog.Header>
                            <Dialog.Body pb="4">
                                <Stack gap="4">
                                    <Field.Root>
                                        <Field.Label>Edited Coupon</Field.Label>
                                        <Input {...register(type=="coupon"?'couponValue' : 'value')} defaultValue={type=='coupon' ?(item as coupon).couponValue||"" : (item as size).value || ""} placeholder="Edited Value" />
                                        <TextError>
                                            {type === "coupon"
                                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                                ? (errors as any).couponValue?.message
                                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                                : (errors as any).value?.message}
                                        </TextError>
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
                                    >
                                        Edit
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
