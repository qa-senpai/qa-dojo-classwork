import { test, expect, APIRequestContext, request } from '@playwright/test';

test.describe('POST /products', { tag: ['@smoke'] }, () => {
  const url = 'https://api.escuelajs.co/api/v1/products';

  test(
    'should create a new product',
    { tag: ['@post'] },
    async ({ request }) => {
      // 1. Send a POST request to /api/v1/products with valid payload
      const productData = {
        title: 'Test Product1' + Math.floor(Math.random() * 1000),
        price: 29.99,
        description: 'A test product for API testing',
        categoryId: 768,
        images: ['https://i.imgur.com/1twoaDy.jpeg'],
      };

      console.log(productData.title);

      const { data, response } = await userExecutePostRequest(
        request,
        url,
        productData,
      );

      // Status code should be 201

      await test.step('Assertions', async () => {
        expect(response.status()).toBe(201);

        expect(data).toHaveProperty('title', productData.title);
        expect(data).toHaveProperty('price', productData.price);
        expect(data).toHaveProperty('description', productData.description);
      });
    },
  );

  test(
    '23 = should create a new product',
    { tag: ['@post'] },
    async ({ request }) => {
      // 1. Send a POST request to /api/v1/products with valid payload
      const productData = {
        title: 'Test Product1' + Math.floor(Math.random() * 1000),
        price: 29.99,
        description: 'A test product for API testing',
        categoryId: 1107,
        images: ['https://i.imgur.com/1twoaDy.jpeg'],
      };

      const { data, response } = await userExecutePostRequest(
        request,
        url,
        productData,
      );

      await test.step('Assertions', async () => {});
    },
  );

  test('1 should create a new product', async ({ request }) => {
    // 1. Send a POST request to /api/v1/products with valid payload
    const productData = {
      title: 'Test Product' + Math.floor(Math.random() * 1000),
      price: 29.99,
      description: 'A test product for API testing',
      categoryId: 1107,
      images: ['https://i.imgur.com/1twoaDy.jpeg'],
    };

    const { data, response } = await userExecutePostRequest(
      request,
      url,
      productData,
    );

    // Response body should contain the created product with a new ID
    expect(data).toHaveProperty('id');
    expect(typeof data.id).toBe('number');
    expect(data.id).toBeGreaterThan(0);

    expect(data).toHaveProperty('title', productData.title);
    expect(data).toHaveProperty('price', productData.price);
    expect(data).toHaveProperty('description', productData.description);
  });
});

async function userExecutePostRequest(
  request: APIRequestContext,
  url: string,
  productData: any,
) {
  const response =
    await test.step(`User execute post request on endpoint ${url}`, async () => {
      const response = await request.post(url, {
        data: productData,
        failOnStatusCode: false,
      });
      const data = await response.json();

      return { data, response };
    });

  return response;
}
