import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { z } from 'zod';
const data = z.object({ publicServices: z.array(z.object({ id: z.string(), path: z.string(), expectedStatus: z.number() })) }).parse(JSON.parse(readFileSync('test-data/api-endpoints.json', 'utf8')));
const contract = z.object({ openapi: z.string().regex(/^3\./), info: z.object({ title: z.string().min(1) }), paths: z.record(z.string(), z.unknown()) });
for (const item of data.publicServices) {
  test(`${item.id} | Public OpenAPI contract`, { tag: ['@smoke', '@api'] }, async ({ request }) => {
    const response = await request.get(item.path, { headers: { Accept: 'application/json' } });
    expect(response.status()).toBe(item.expectedStatus);
    expect(response.headers()['content-type']).toContain('json');
    const body = contract.parse(await response.json());
    expect(body.paths).toHaveProperty('/accounts/{accountId}');
    expect(body.paths).toHaveProperty('/customers/{customerId}/accounts');
  });
}
