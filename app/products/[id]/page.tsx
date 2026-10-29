
import prisma from "@/prisma/client"
import { $Enums } from "@prisma/client"
import FullInformationProduct from "./FullInformationProduct"
import RelatedProducts from "./RelatedProducts"
import { getServerSession } from "next-auth"
import authOptions from "@/app/auth/authOptions"

interface Props {
    params: Promise<{ id: string }>
}
export interface ProductWithStocks {
    name: string;
    id: number;
    description: string | null;
    price: number;
    createdAt: Date;
    updatedAt: Date;
    category: $Enums.Category;
    gender: $Enums.Gender;
    image: string;
    isArchived: boolean | null;
    archivedAt: Date | null;
    stocks: {
        id: number;
        quantity:number;
        size: {
            value: string;
            id: number
        }
    }[]
    carts:{
        productStock:{
            id:number;
            quantity:number
        }
    }[]
}

const ProductDetailsPage = async ({ params }: Props) => {
    const session = await getServerSession(authOptions)
    const { id } = await params
    const currentId = parseInt(id)
    const currentProduct = await prisma.product.findUnique({
        where: {
            id: currentId
        },
        include: {
            stocks: {
                include:{
                    size:true
                }
            },
            carts:{
                include:{
                    productStock:true
                }
            }
        },
    })

    const productsCart = await prisma.cart.findMany({
        where:{
            user:{
                email: session?.user?.email
            }
        }
    })
    return (
        <>
            <FullInformationProduct productsCart={productsCart} currentProduct={currentProduct!} />
            <RelatedProducts currentProduct={currentProduct!} />
        </>
    )
}

export default ProductDetailsPage
