import { Redis } from "@upstash/redis";

const redis = Redis.fromEnv();

const PRODUCTS_VERSION_KEY = "products:cache:version";
const DEFAULT_TTL_SECONDS = 60;

export interface ProductsCacheParams {
    mode: "search" | "list";
    page: number;
    pageSize: number;
    category?: string;
    gender?: string;
    search?: string;
}

export async function getProductsCacheVersion(): Promise<string> {
    try {
        const version = await redis.get<string | number>(PRODUCTS_VERSION_KEY);
        return version ? String(version) : "1";
    } catch {
        return "1";
    }
}

export function buildProductsCacheKey(version: string,params: ProductsCacheParams): string {
    const cat = params.category || "all";
    const gen = params.gender || "all";
    const q = params.search ? params.search.trim().toLowerCase() : "none";

    return [
        "products",
        `v${version}`,
        `mode=${params.mode}`,
        `page=${params.page}`,
        `size=${params.pageSize}`,
        `cat=${cat}`,
        `gen=${gen}`,
        `q=${q}`,
    ].join(":");
}

export async function getFromCache<T>(key: string): Promise<T | null> {
    try {
        const data = await redis.get<T>(key);
        return data ?? null;
    } catch{
        return null;
    }
}

export async function setInCache<T>(
    key: string,
    value: T,
    ttlSeconds: number = DEFAULT_TTL_SECONDS
): Promise<void> {
    try {
        await redis.set(key, value, { ex: ttlSeconds });
    } catch  {
        
    }
}

export async function invalidateProductsCache(): Promise<void> {
    try {
        await redis.incr(PRODUCTS_VERSION_KEY);
    } catch{
        
    }
}