import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { notFound, unauthorized } from "../../HelpedMethod/helpedMethod";

export async function POST() {
    try {
        if (process.env.NEXT_PUBLIC_DEMO_MODE !== "true") {
            return unauthorized()
        }

        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return unauthorized()
        }

        const currentUser = await prisma.user.findUnique({
            where: { email: session.user.email },
            select: { id: true, role: true },
        });

        if (!currentUser) {
            return notFound()
        }

        const nextRole = currentUser.role === "SUPERUSER" ? "USER" : "SUPERUSER";

        const updatedUser = await prisma.user.update({
            where: { id: currentUser.id },
            data: { role: nextRole },
            select: { role: true },
        });

        return NextResponse.json({ role: updatedUser.role });
    } catch {
        return NextResponse.json(
            { error: "Failed to switch role" },
            { status: 500 }
        );
    }
}