import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const defaultPaginations = [
    { paginationOn: "Products", pageSize: 10 },
    { paginationOn: "Dashboard Orders", pageSize: 20 },
    { paginationOn: "Return Requests", pageSize: 2 },
    { paginationOn: "My Purchases", pageSize: 2 },
    { paginationOn: "Users", pageSize: 1 },
    { paginationOn: "Archive", pageSize: 2 },
    { paginationOn: "My Orders", pageSize: 5 },
];

async function main() {
    for (const item of defaultPaginations) {
        const existing = await prisma.pagination.findFirst({
            where: { paginationOn: item.paginationOn },
            select: { id: true },
        });

        if (!existing) {
            await prisma.pagination.create({
                data: {
                    paginationOn: item.paginationOn,
                    pageSize: item.pageSize,
                },
            });
        }
    }

}

main()
    .catch(() => {
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });