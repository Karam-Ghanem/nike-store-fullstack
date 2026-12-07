
// import { couponSchema } from "@/app/api/coupon/route"
// import { Button, Dialog, Field, Input, Portal, Stack } from "@chakra-ui/react"
// import { zodResolver } from "@hookform/resolvers/zod"
// import { coupon } from "@prisma/client"
// import axios from "axios"
// import { useRouter } from "next/navigation"
// import { useRef,  } from "react"
// import { useForm } from "react-hook-form"
// import TextError from "@/app/puplicComponents/TextError"
// import z from 'zod'

// export type Coupon = z.infer<typeof couponSchema>

// const EditDialog = ({ coupon }: { coupon: coupon }) => {

//     const router = useRouter()
//     const { register, handleSubmit, formState: { errors } } = useForm<Coupon>({resolver:zodResolver(couponSchema)})
//     const ref = useRef<HTMLInputElement | null>(null)
//     return (
//         <Dialog.Root initialFocusEl={() => ref.current}>
//             <Dialog.Trigger asChild>
//                 <Button size={'xs'} bg={'blue'} color={'white'} _hover={{ color: "blue", bg: "white" }} >Edit</Button>
//             </Dialog.Trigger>
//             <Portal>
//                 <Dialog.Backdrop />
//                 <Dialog.Positioner>
//                     <form onSubmit={handleSubmit(async(data)=>{
//                         await axios.patch(`/api/coupon/${coupon.id}`, { couponValue:data.couponValue })
//                         router.refresh()
//                     })}>
//                         <Dialog.Content>
//                             <Dialog.Header>
//                                 <Dialog.Title>Edit Coupon</Dialog.Title>
//                             </Dialog.Header>
//                             <Dialog.Body pb="4">
//                                 <Stack gap="4">
//                                     <Field.Root>
//                                         <Field.Label>Edited Coupon</Field.Label>
//                                         <Input {...register('couponValue')} defaultValue={coupon.couponValue || ""} placeholder="Edited Coupon" />
//                                         <TextError>{errors.couponValue?.message}</TextError>
//                                     </Field.Root>
//                                 </Stack>
//                             </Dialog.Body>
//                             <Dialog.Footer>
//                                 <Dialog.ActionTrigger asChild>
//                                     <Button className="cancel" variant="outline">Cancel</Button>
//                                 </Dialog.ActionTrigger>
//                                 <Dialog.ActionTrigger asChild>
//                                     <Button
//                                         size={'xs'}
//                                         bg={'blue'}
//                                         color={'white'}
//                                         _hover={{ color: "blue", bg: "white" }}
//                                         type="submit"
//                                     >
//                                         Edit
//                                     </Button>
//                                 </Dialog.ActionTrigger>
//                             </Dialog.Footer>
//                         </Dialog.Content>
//                     </form>

//                 </Dialog.Positioner>
//             </Portal>
//         </Dialog.Root>
//     )
// }


// export default EditDialog