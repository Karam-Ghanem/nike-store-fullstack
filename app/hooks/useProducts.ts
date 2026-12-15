import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Product } from "@/app/products/ProductsData";
import { useSearchParams } from "next/navigation";

interface UseProductsParams {
    category?: string | null;
    gender?: string | null;
    page?: string | null;
    initialProducts?: Product[];
}

interface ProductsResponse {
    products: Product[];
    itemCount: number;
}

export function useProducts({
    initialProducts,
}: UseProductsParams) {


    
    const searchParams = useSearchParams();
    const categoryFilter = searchParams.get("category");
    const genderFilter = searchParams.get("gender");
    const page = searchParams.get("page");


    const isDefaultFirstPage = !categoryFilter && !genderFilter && !page;

    return useQuery<ProductsResponse>({
        initialData:
            isDefaultFirstPage && initialProducts
                ? { products: initialProducts, itemCount: initialProducts.length }
                : undefined,
        queryKey: ["products", categoryFilter ?? null, genderFilter ?? null, page ?? null],
        queryFn: async () => {
            const params = new URLSearchParams();
            if (categoryFilter) params.append("category", categoryFilter);
            if (genderFilter) params.append("gender", genderFilter);
            if (page) params.append("page", page);

            const url = params.toString()
                ? `/api/products?${params.toString()}`
                : "/api/products";

            const res = await axios.get<ProductsResponse>(url);
            return res.data;
        },
        staleTime: 0,
        retry: 3,
    });
}