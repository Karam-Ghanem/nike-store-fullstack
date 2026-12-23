import { GoogleGenAI } from "@google/genai";

let cachedClient: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not set in environment variables.");
    }

    if (!cachedClient) {
        cachedClient = new GoogleGenAI({ apiKey });
    }

    return cachedClient;
}

// نموذج سريع ومناسب للـ JSON المنظم والردود القصيرة
export const GEMINI_MODEL = "gemini-3.5-flash-lite";
