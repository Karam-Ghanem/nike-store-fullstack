import { getServerSession } from "next-auth"
import { OrderInterface } from "../myProfile/myOrders/page"
import MainTitle from "../puplicComponents/MainTitle"
import { getInitialPurchases } from "./HelperMethod/helperMethod"
import MyPurchasesPageComponent from "./MyPurchasesPageComponent"
import authOptions from "../auth/authOptions"
import { getPageSize } from "../helperMethod"



const MyPurchasesPage = async() => {
    const session = await getServerSession(authOptions)

    if(!session)
        return <MainTitle title="un authorized"/>

    const myPurchases = await getInitialPurchases()

    const pageSize = await getPageSize('My Purchases')


    return (
        <>
            <MainTitle title="my purchases" />
            <MyPurchasesPageComponent pageSize={pageSize}  initialPurchases={myPurchases as OrderInterface[]}/>
        </>
    )
}

export default MyPurchasesPage



