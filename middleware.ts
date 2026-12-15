import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

const ADMIN_ROLES = ["SUPERUSER", "ADMIN"];

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const pathname = req.nextUrl.pathname;

        if (pathname.startsWith("/dashboard")) {
            const role = typeof token?.role === "string" ? token.role : "";
            if (!ADMIN_ROLES.includes(role)) {
                return NextResponse.redirect(new URL("/", req.url));
            }
        }

        return NextResponse.next();
    },
    {
        callbacks: {
            // يسمح بالمرور فقط إذا كان المستخدم مسجلاً دخوله (يملك token)
            // وإذا لم يكن مسجلاً، يحوّله NextAuth تلقائياً إلى صفحة تسجيل الدخول
            authorized: ({ token }) => !!token,
        },
    }
);

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/cart/:path*",
        "/favorite/:path*",
        "/my_purchases/:path*",
        "/myProfile/:path*",
    ],
};