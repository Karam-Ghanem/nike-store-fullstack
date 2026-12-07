import { $Enums, favorite, cart } from "@prisma/client";
import { OrderItemInterface } from "../myProfile/myOrders/page";


export interface Product {
    name: string
    id: number
    description: string | null
    price: number
    createdAt: Date
    updatedAt: Date
    category: $Enums.Category
    gender: $Enums.Gender
    image: string
    discountProcess?:boolean | null
    isArchived: boolean | null
    archivedAt: Date | null
    favorites?: favorite[]
    orderItems?: OrderItemInterface[]
    carts?: cart[]
    isDiscounted: boolean
    oldPrice: number
    stocks?: Productstock[]

}export interface Productstock {
    id: number
    quantity: number
    sizeId: number
    size: {
        value: string
    }
}

