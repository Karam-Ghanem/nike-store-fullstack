import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request:NextRequest) {
    const session = await getServerSession()
    const emailUser = session?.user?.email;
    const currentUser = await prisma.user.findUnique({
        where:{
            email: emailUser ||''
        }
    })

    if(!currentUser){
        return NextResponse.json({error:'User Not Found !'},{status:404})
    }
    const userId = currentUser?.id
    const body = await request.json();
    const { totalAmount, endNumberForm, latitude, longitude, textAddress } = body;

    if (totalAmount<=0 || !endNumberForm || !latitude || !longitude || !textAddress) {
        return new Response(JSON.stringify({message: "Missing required fields"}), {status: 400});
    }
    const productsCart = await prisma.cart.findMany({
        where:{
            userId: userId
        },
        include:{
            productCart:true,
            productStock:true
        }
    })




    const result = await prisma.$transaction(async(prisma)=>{

// انشاء جدول ال order 
        const newOrder = await prisma.order.create({
            data: {
                latitude,
                longitude,
                textAddress,
                totalAmount,
                status:'PENDING',
                userPhoneNumber: endNumberForm,
                userId,
            }
        })
// من اجل كل عنصر موجود بالسله بدي مر عليه مشان اعرف العنوان تبع المخزن الخاص فيه 
        for (const productCart of productsCart){
// المخزن الخاص بالمنتج الحالي بالسله
            const currentProductStock = await prisma.productstock.findUnique({
                where:{
                    id: productCart.productStockId
                }
            })

 // انشاء جدول orderItem يخزن كل عنصر موجود بالطلب
            const {price,id} = productCart.productCart
            await prisma.orderItem.create({
                data:{
                    priceAtPurchase: price,
                    orderId: newOrder.id,
                    productId:id,
                    productStockId: currentProductStock?.id ||0,
                    quantity: productCart.productQuantity,
                }
            })

// هلا بدي عدل المخزن بانقاص الكميه المراد شراؤها 

            await prisma.productstock.update({
                where:{
                    id:currentProductStock?.id
                },
                data:{
                    quantity:{
                        decrement: productCart.productQuantity
                    }
                }
            })

        }
// انتهت حلقة for


// تفريغ السله من المنتجات 
        await prisma.cart.deleteMany({
            where:{
                userId: userId
            }
        })



        return newOrder


    })
    // انتهت المناقله 

    return NextResponse.json({result,orderId:result.id},{status:200})
}


export async function GET(request:NextRequest) {

    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get('status')
    const validationStatus = (status=="PAID" || status=="PENDING") ? status : undefined
    const user = searchParams.get('user')
    const orderByWord = searchParams.get('orderBy') ? searchParams.get('orderBy') : undefined
    const asc = orderByWord?.includes('ASC') 

    const session = await getServerSession()

    const currentuser  = await prisma.user.findUnique({
        where:{
            email:session?.user?.email||""
        }
    })

    let Orders;

    if(currentuser?.role!="USER"){
        Orders = await prisma.order.findMany({
            where:{
                ...(validationStatus && { status: validationStatus }),
                ...(user && { user:{name:user} }),
                
            },
            orderBy: {
                totalAmount: asc ?'asc' : 'desc'
            },
            include: {
                user:true,
                orderItems: {
                    include: {
                        product: true,
                        productStock: {
                            include: {
                                size: true
                            }
                        }
                    }
                }
            }
        })
    }
    else{
        Orders = await prisma.order.findMany({
            where: {
                userId: currentuser?.id,
                ...(validationStatus && { status: validationStatus }),

            },
            orderBy: {
                totalAmount: asc ? 'asc' : 'desc'
            },
            include: {
                orderItems: {
                    include: {
                        product: true,
                        productStock: {
                            include: {
                                size: true
                            }
                        }
                    }
                }
            }
        })
    }



    if(!Orders)
        return NextResponse.json({error:"Not Found !"},{status:404})

    
    return NextResponse.json(Orders)
}



