import { expect } from '@playwright/test';
import { test } from './products.fixtures.spec';

let productId: number;

test.beforeEach(async ({ request }) => {
  const createData = {
    title: 'Product to Delete' + Math.floor(Math.random() * 1000),
    price: 15.99,
    description: 'A test product for deletion testing',
    categoryId: 768,
    images: ['https://i.imgur.com/1twoaDy.jpeg'],
  };

  const createResponse = await request.post('/api/v1/products', {
    data: createData,
  });
  const createdProduct = await createResponse.json();
  productId = createdProduct.id;
});

test.afterEach(async ({}) => {});

test('should delete a product', async ({ request }) => {
  const deleteResponse = await request.delete(`/api/v1/products/${productId}`, {
    failOnStatusCode: true,
  });

  expect(deleteResponse.status()).toBe(200);

  const getResponse = await request.get(`/api/v1/products/${productId}`, {
    failOnStatusCode: false,
  });

  expect(getResponse.status()).toBe(400);
});

test('2 should delete a product', async ({ request }) => {
  const deleteResponse = await request.delete(`/api/v1/products/${productId}`);

  expect(deleteResponse.status()).toBe(200);

  const getResponse = await request.get(`/api/v1/products/${productId}`);
  const getData = await getResponse.json();

  expect(getResponse.status()).toBe(400);
  expect(getData).toHaveProperty('message');
  expect(getData.message).toContain(
    'Could not find any entity of type "Product"',
  );
});
