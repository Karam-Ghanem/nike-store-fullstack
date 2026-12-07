import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { NextRequest, NextResponse } from 'next/server';

const redis = Redis.fromEnv();

//  حماية صارمة: للكوبونات وتسجيل الدخول (5 محاولات في الدقيقة)
export const strictRateLimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, '1 m'),
    prefix: 'ratelimit:strict',
});

//  حماية الطلبات: إنشاء الطلبات (5 طلبات في الدقيقة لكل مستخدم)
export const orderRateLimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, '1 m'),
    prefix: 'ratelimit:order',
});

//  حماية عامة: التصفح والبحث (60 طلب في الدقيقة لكل IP)
export const generalRateLimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(60, '1 m'),
    prefix: 'ratelimit:general',
});

// استخراج عنوان IP الخاص بالمستخدم
export function getClientIp(request: NextRequest): string {
    const forwardedFor = request.headers.get('x-forwarded-for');
    if (forwardedFor) {
        return forwardedFor.split(',')[0].trim();
    }
    return request.headers.get('x-real-ip') ?? '127.0.0.1';
}

// دالة موحدة لفحص الحد وإرجاع رد 429 عند التجاوز
export async function checkRateLimit(
    limiter: Ratelimit,
    identifier: string
): Promise<NextResponse | null> {
    const { success, limit, remaining, reset } = await limiter.limit(identifier);

    if (!success) {
        const retryAfterSeconds = Math.max(1, Math.ceil((reset - Date.now()) / 1000));

        return NextResponse.json(
            {
                error: 'Rate limit exceeded. Please try again later.',
                retryAfter: retryAfterSeconds,
            },
            {
                status: 429,
                headers: {
                    'Retry-After': String(retryAfterSeconds),
                    'X-RateLimit-Limit': String(limit),
                    'X-RateLimit-Remaining': String(remaining),
                    'X-RateLimit-Reset': String(reset),
                },
            }
        );
    }

    return null;
}