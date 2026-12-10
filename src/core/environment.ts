import 'dotenv/config';
import { z } from 'zod';
const schema = z.object({
  BASE_URL: z.url().default('https://parabank.parasoft.com/parabank/'),
  WORKERS: z.coerce.number().int().min(1).max(16).default(2),
  RETRIES: z.coerce.number().int().min(0).max(2).default(0),
});
export const env = schema.parse(process.env);
const url = new URL(env.BASE_URL);
if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
  throw new Error('BASE_URL must be an HTTP(S) application root without credentials, query or fragment');
}
export const baseURL = env.BASE_URL.replace(/\/?$/, '/');
