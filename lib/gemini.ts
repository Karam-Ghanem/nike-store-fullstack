import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set in environment variables.");
}

export const ai = new GoogleGenAI({ apiKey });

// نموذج سريع ومناسب للـ JSON المنظم والردود القصيرة
export const GEMINI_MODEL = "gemini-3.5-flash-lite";
