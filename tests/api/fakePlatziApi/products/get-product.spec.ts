// spec: specs/products-api.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Products API CRUD Operations', () => {
  test('should retrieve a single product by ID', async ({ request }) => {
    // First create a product to ensure we have a valid ID
    const createData = {
      title: "Test Product for Retrieval",
      price: 29.99,
      description: "A test product for single retrieval testing",
      categoryId: 1107,
      images: ["https://i.imgur.com/1twoaDy.jpeg"]
    };
    
    const createResponse = await request.post('https://api.escuelajs.co/api/v1/products', {
      data: createData
    });
    const createdProduct = await createResponse.json();
    const productId = createdProduct.id;

    // 1. Send a GET request to /api/v1/products/{id}
    const response = await request.get(`https://api.escuelajs.co/api/v1/products/${productId}`);
    const data = await response.json();

    // Status code should be 200
    expect(response.status()).toBe(200);
    
    // Response body should be an object representing the product with the requested ID
    expect(data).toHaveProperty('id', productId);
    expect(data).toHaveProperty('title', createData.title);
    expect(data).toHaveProperty('price', createData.price);
    expect(data).toHaveProperty('description', createData.description);
  });
});