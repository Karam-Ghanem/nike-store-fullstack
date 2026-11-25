import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request:NextRequest) {
    const session = await getServerSession()
    
    const body = await request.json()

    const { orderId, returnReason } = body

    const currentUser = await prisma.user.findUnique({
        where:{
            email:session?.user?.email||''
        }
    })
    
    const currentOrder = await prisma.order.findUnique({
        where:{
            id:orderId,
            // userId:currentUser?.id
        }
    })

    if(!currentOrder)
        return NextResponse.json({error:'Not Found'},{status:404})


    const now = new Date();
    const orderDate = new Date(currentOrder.createdAt);

    // الفرق بالميلي ثانية
    const diffInMs = now.getTime() - orderDate.getTime();

    // تحويل الفرق إلى ساعات أو أيام
    // const diffInHours = diffInMs / (1000 * 60 * 60);
    const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

    // هل مر أكثر من ساعه؟
    const isTimeLimitExceeded = diffInDays >currentOrder.returnDeadline
    if (isTimeLimitExceeded)
        return NextResponse.json({ error: 'RETURN_TIME_EXCEEDED' }, { status: 400 })



    if(currentOrder.status!=='PAID')
        return NextResponse.json({ error:'Can Not Do It'},{status:400})


    await prisma.order.update({
        where:{
            id:currentOrder.id
        },
        data:{
            returnRequestStatus:'PENDING'
        }
    })

    const newReturnRequest = await prisma.returnRequest.create({
        data:{
            requestStatus:'PENDING',
            userId:currentUser?.id||'',
            orderId:currentOrder.id,
            returnReason,
        }
    })

    return NextResponse.json(newReturnRequest)
}





export async function GET(request:NextRequest) {
    const session = await getServerSession()

    const currentUser = await prisma.user.findUnique({
        where:{
            email:session?.user?.email||''
        },
        
    })
    if(currentUser?.role=='SUPERUSER' || currentUser?.role=='ADMIN'){
        const requestedToReturnOrders = await prisma.returnRequest.findMany({
            include:{
                user:true
            }
        })
        return NextResponse.json(requestedToReturnOrders)
    }
    else{
        return NextResponse.json({ error:'Unauthorized'},{status:401})
    }
}