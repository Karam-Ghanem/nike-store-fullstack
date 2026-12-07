import { $Enums } from "@prisma/client";
import { NextResponse } from "next/server";


export const ISADMIN = (userRole: $Enums.Role)=>{
    if (userRole == 'ADMIN' || userRole =='SUPERUSER') return true
    return false

}

// 400 Bad Request - خطأ في صياغة البيانات أو نقص في حقل إجباري

export function badRequest() {
    return NextResponse.json({ error:"Bad Request: invalid data or missing required field"},{ status: 400 });
}

// 401 Unauthorized - فشل المصادقة أو غياب/انتهاء التوكن أو الجلسة
export function unauthorized() {
    return NextResponse.json({ error: "Unauthorized: authentication failed or token missing/expired" }, { status: 401 });
}

// 403 Forbidden - هوية معروفة لكن لا يملك الصلاحية للوصول إلى المورد
export function forbidden() {
    return NextResponse.json({ error: "Forbidden: you do not have permission to access this resource" }, { status: 403 });
}

// 404 Not Found - الرابط غير موجود أو العنصر المطلوب غير موجود / تم حذفه
export function notFound() {
    return NextResponse.json({ error: "Not Found: resource or item does not exist" }, { status: 404 });
}

export function conflict() {
    return NextResponse.json({ error:"This record already exists"}, { status: 409 });
}