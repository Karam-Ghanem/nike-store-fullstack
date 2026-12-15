import { PrismaClient, Category, Gender } from "@prisma/client";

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

const defaultSizes = ["39", "40", "41", "42", "43", "44"];

const uploadThingImages = [
    "https://tzk25wbsa3.ufs.sh/f/pBLV8agYSj2PSugHzkhZCtFIPcTzKQhOHwjNMDnadikGeX56",
    "https://tzk25wbsa3.ufs.sh/f/pBLV8agYSj2PGk7XXeimLEsdUPX6YO4Wtre3gFkScx5oN2qi",
    "https://tzk25wbsa3.ufs.sh/f/pBLV8agYSj2PMoi4KokxVTqIh94iRvzQdLyO7AEpFatcBkCD",
    "https://tzk25wbsa3.ufs.sh/f/pBLV8agYSj2PSoTgtfhZCtFIPcTzKQhOHwjNMDnadikGeX56",
    "https://tzk25wbsa3.ufs.sh/f/pBLV8agYSj2PhrNq38EZTXmsnbpltf5oj9qDOEMiR0KAgIGr",
    "https://tzk25wbsa3.ufs.sh/f/pBLV8agYSj2PRIvx3QVgGu9sezS0Ck75PqZyKl8omcXpYnbM",
    "https://tzk25wbsa3.ufs.sh/f/pBLV8agYSj2PwCn9nXpH5OF48eUChw1LJPD97MfTmKtgZyxl",
    "https://tzk25wbsa3.ufs.sh/f/pBLV8agYSj2Pkq2a8HmAhwdXZ5My28amj6qTWR1rti09SnDK",
];

const baseModels = [
    "Nike Air Max",
    "Nike Pegasus",
    "Nike Dunk Low",
    "Nike Zoom GT",
    "Nike Metcon",
    "Nike Blazer Mid",
    "Nike Vaporfly",
    "Nike Cortez",
];

const categories = Object.values(Category);
const genders = Object.values(Gender);

async function main() {
    // 1. إعدادات الترقيم
    for (const item of defaultPaginations) {
        await prisma.pagination.upsert({
            where: { paginationOn: item.paginationOn },
            update: { pageSize: item.pageSize },
            create: {
                paginationOn: item.paginationOn,
                pageSize: item.pageSize,
            },
        });
    }

    // 2. المقاسات
    const sizeRecords = [];
    for (const value of defaultSizes) {
        const sizeRow = await prisma.size.upsert({
            where: { value },
            update: {},
            create: { value },
        });
        sizeRecords.push(sizeRow);
    }

    // 3. جلب المنتجات الموجودة مسبقاً
    const existingProducts = await prisma.product.findMany({
        select: { id: true, name: true },
    });
    const existingByName = new Map(existingProducts.map((p) => [p.name, p.id]));
    const allProductIds: number[] = [...existingProducts.map((p) => p.id)];

    // 4. إنشاء 100 منتج (منها مخفضة) وتوزيع صور UploadThing عليها
    for (let i = 1; i <= 100; i++) {
        const padded = String(i).padStart(3, "0");
        const modelName = baseModels[(i - 1) % baseModels.length];
        const name = `${modelName} #${padded}`;
        const image = uploadThingImages[(i - 1) % uploadThingImages.length];

        const isDiscounted = i % 3 === 0;
        const basePrice = 65 + ((i * 7) % 115);
        const price = isDiscounted ? Number((basePrice * 0.8).toFixed(2)) : basePrice;
        const oldPrice = isDiscounted ? basePrice : 0;

        const category = categories[(i - 1) % categories.length];
        const gender = genders[(i - 1) % genders.length];

        const existingId = existingByName.get(name);
        if (existingId) {
            await prisma.product.update({
                where: { id: existingId },
                data: { image },
            });
            continue;
        }

        const created = await prisma.product.create({
            data: {
                name,
                description: `Authentic ${name} designed for comfort, durability, and daily performance.`,
                price,
                oldPrice,
                isDiscounted,
                category,
                gender,
                image,
                isArchived: false,
            },
            select: { id: true },
        });

        allProductIds.push(created.id);
    }

    // 5. ربط جميع المنتجات بالمقاسات في جدول productstock
    const stockRows: { productId: number; sizeId: number; quantity: number }[] = [];
    for (const productId of allProductIds) {
        for (const sizeRow of sizeRecords) {
            stockRows.push({
                productId,
                sizeId: sizeRow.id,
                quantity: 10 + (productId % 15),
            });
        }
    }

    if (stockRows.length > 0) {
        await prisma.productstock.createMany({
            data: stockRows,
            skipDuplicates: true,
        });
    }
}

main()
    .catch((err) => {
        console.error("Seed error:", err);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });