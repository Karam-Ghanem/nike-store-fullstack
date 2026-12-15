import type { Metadata } from "next";
import { RequestStatus, Role, User } from "@prisma/client"

import ReturnRequestsPageComponent from "./ReturnRequestsPageComponent"
import { getInitialReturnRequest } from "./HelperMethod/helperMethod";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";
import MainTitle from "@/app/puplicComponents/MainTitle";
import { isAdmin } from "@/app/user/helperMethod";
import { getPageSize } from "@/app/helperMethod";

export const metadata: Metadata = {
    title: "Return Requests",
};

export interface ReturnRequest {
    id: number;
    orderId: number;
    userId: string;
    requestStatus: RequestStatus;
    returnReason: string;
    createdAt: Date;
    updatedAt: Date;
    user: User
}
const ReturnRequestsPage = async () => {

    const session = await getServerSession(authOptions)

    if (!session)
        return <MainTitle title="Sign in required" />

    if (session && !isAdmin(session.user.role as Role))
        return <MainTitle title="un authorized" />


    const returnRequest = await getInitialReturnRequest()

    const pageSize = await getPageSize('Return Requests')

    if (!returnRequest || returnRequest && returnRequest.length < 1)
        return <MainTitle title="no return request to show" />


    return (
        <>
            <ReturnRequestsPageComponent pageSize={pageSize} initialReturnRequest={returnRequest as ReturnRequest[]} />
        </>
    )
}

export default ReturnRequestsPage