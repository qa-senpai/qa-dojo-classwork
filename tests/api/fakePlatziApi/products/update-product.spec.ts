import { test, expect } from '@playwright/test';

test.describe('PUT /products/id', () => {
  let productId: number;

  test.beforeEach(async ({ request }) => {
    const createData = {
      title: 'Product to Delete' + Math.floor(Math.random() * 1000),
      price: 15.99,
      description: 'A test product for deletion testing',
      categoryId: 1107,
      images: ['https://i.imgur.com/1twoaDy.jpeg'],
    };

    const createResponse = await request.post('/api/v1/products', {
      data: createData,
    });

    const createdProduct = await createResponse.json();
    productId = createdProduct.id;
  });

  test.afterEach(async ({ request }) => {
    await request.delete(`/api/v1/products/${productId}`);
  });

  test(
    'should update an existing product',
    { tag: '@update' },
    async ({ request }) => {
      const updateData = {
        title: 'Updated Test Product',
        price: 39.99,
        description: 'An updated test product for API testing',
        images: ['https://i.imgur.com/1twoaDy.jpeg'],
      };

      const response =
        await test.step('Update the product details', async () => {
          const response = await request.put(
            `/api/v1/products/${productId}`,
            {
              data: updateData,
            },
          );

          return response;
        });

      await test.step('Verify the response status', async () => {
        expect(response.status()).toBe(200);
      });
    },
  );
});
