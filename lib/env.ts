import { z } from "zod";



const serverEnvSchema = z.object({
  DECODO_API_KEY: z.string().trim().min(1, "DECODO_API_KEY is required"),
  GEMINI_API_KEY: z.string().trim().min(1, "GEMINI_API_KEY is required"),
  GEMINI_MODEL: z.string().trim().optional(),
  DECODO_PROXY_POOL: z.string().trim().optional(),
  DECODO_HEADLESS_MODE: z.string().trim().optional(),
  DECODO_TIMEOUT_MS: z.coerce.number().int().positive().optional(),
});

export type ServerEnv = {
  decodoApiKey: string;
  decodoProxyPool: string;
  decodoHeadlessMode: string;
  decodoTimeoutMs: number;
  geminiApiKey: string;
  geminiModel: string;
};

let cachedEnv: ServerEnv | null = null;

export function getServerEnv(): ServerEnv {
  if (cachedEnv) {
    return cachedEnv;
  }

  const parsedEnv = serverEnvSchema.parse({
    DECODO_API_KEY: process.env.DECODO_API_KEY,
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    GEMINI_MODEL: process.env.GEMINI_MODEL,
    DECODO_PROXY_POOL: process.env.DECODO_PROXY_POOL,
    DECODO_HEADLESS_MODE: process.env.DECODO_HEADLESS_MODE,
    DECODO_TIMEOUT_MS: process.env.DECODO_TIMEOUT_MS,
  });

  cachedEnv = {
    decodoApiKey: parsedEnv.DECODO_API_KEY,
    decodoProxyPool: parsedEnv.DECODO_PROXY_POOL || "premium",
    decodoHeadlessMode: parsedEnv.DECODO_HEADLESS_MODE || "html",
    decodoTimeoutMs: parsedEnv.DECODO_TIMEOUT_MS ?? 20000,
    geminiApiKey: parsedEnv.GEMINI_API_KEY,
    geminiModel: parsedEnv.GEMINI_MODEL ?? "gemini-2.5-flash",
  };

  return cachedEnv;
}