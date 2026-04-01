// spec: specs/products-api.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Products API CRUD Operations', () => {
  test('should handle fetching a non-existent product', async ({ request }) => {
    // 1. Send a GET request to /api/v1/products/{nonexistent-id}
    const response = await request.get('https://api.escuelajs.co/api/v1/products/999999999');
    const data = await response.json();

    // Status code should be 400 Bad Request
    expect(response.status()).toBe(400);
    
    // Error message should be present in the response
    expect(data).toHaveProperty('message');
    expect(data.message).toContain('Could not find any entity of type "Product"');
    expect(data).toHaveProperty('path', '/api/v1/products/999999999');
  });
});