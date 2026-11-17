import MainTitle from "../puplicComponents/MainTitle"
import prisma from "@/prisma/client"
import MyPurchasesOrderTable from "./MyPurchasesOrderTable"


const MyPurchasesPage = async() => {

    const orders = await prisma.order.findMany({
        where:{
            status:"PAID"
        }
    })



    if (orders!.length < 1) return <MainTitle title="no orders to show" />
    return (
        <>
        <MainTitle title="my purchases"/>
        <MyPurchasesOrderTable orders={orders!}/>
        </>
    )
}

export default MyPurchasesPage



