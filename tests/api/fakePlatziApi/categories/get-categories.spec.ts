import { test, expect } from '@playwright/test';
import { z } from 'zod';

// Get a single category by ID +
// Get a single category by slug +
// Create a category +
// Update a category +
// Delete a category +
// Get all products by category +
// Category Schema +

// обовʼязково використовуйте

// test.describe +
// test.step
// tag: {}
// beforeEach +
// afterEach +
// schema validation (joi або zod) +

test.describe('GET1 categories', () => {
  let categoryId: number;

  test.beforeEach(async ({ request }) => {
    console.log('beforeEach');

    const newCategory = {
      name: 'Test Category' + Math.floor(Math.random() * 1000),
      image: 'https://example.com/image.jpg',
    };
    const response = await request.post(
      '/api/v1/categories',
      {
        data: newCategory,
      },
    );
    const data = await response.json();
    categoryId = data.id;
  });

  test.afterEach(async ({ request }) => {
    console.log('afterEach');
    await request.delete(
      `/api/v1/categories/${categoryId}`,
    );
  });

  test(
    'Should return a single category by ID',
    {
      tag: '@get',
    },
    async ({ request }) => {
      const response = await request.get(
        `/api/v1/categories/${categoryId}`,
      );
      const data = await response.json();

      await test.step('Validate GET /category by id response schema', async () => {
        expect(response.status()).toBe(200);

        const categoryByIdSchema = z.object({
          id: z.number().int().positive(),
          name: z.string().min(1),
          slug: z.string().min(1),
          image: z.url(),
          creationAt: z.string().min(1),
          updatedAt: z.string().min(1),
        });
        const result = categoryByIdSchema.safeParse(data);
        expect(result.success).toBeTruthy();
      });

      await test.step('Assertions for get request on endpoint /categories/id', async () => {
        expect(response.status()).toBe(200);
        expect(data).toBeInstanceOf(Object);
        expect(data).toHaveProperty('id');
        expect(data).toHaveProperty('name');
        expect(data).toHaveProperty('slug');
        expect(data).toHaveProperty('image');
        expect(data).toHaveProperty('creationAt');
        expect(data).toHaveProperty('updatedAt');
      });
    },
  );
});

test.describe('GET /categories', () => {
  test(
    'Should return a list of categories',
    {
      tag: '@get',
    },
    async ({ request }) => {
      const response = await request.get(
        '/api/v1/categories',
      );
      const data = await response.json();

      await test.step('Validate GET /categories response schema', async () => {
        expect(response.status()).toBe(200);

        const categoriesSchema = z.array(
          z.object({
            id: z.number().int().positive(),
            name: z.string(),
            image: z.url().min(1),
            slug: z.string().min(1),
            creationAt: z.string().min(1),
            updatedAt: z.string().min(1),
          }),
        );

        const result = categoriesSchema.safeParse(data);
        expect(result.success).toBeTruthy();
      });

      await test.step('Assertions for get request on endpoint /categories', async () => {
        expect(response.status()).toBe(200);
        expect(data).toBeInstanceOf(Array);
        expect(data.length).toBeGreaterThan(0);
        expect(data[0]).toHaveProperty('id');
        expect(data[0]).toHaveProperty('name');
        expect(data[0]).toHaveProperty('slug');
        expect(data[0]).toHaveProperty('image');
        expect(data[0]).toHaveProperty('creationAt');
        expect(data[0]).toHaveProperty('updatedAt');
      });
    },
  );

  test(
    'Should return a single category by slug',
    {
      tag: '@get',
    },
    async ({ request }) => {
      const getCategoriesResponse = await request.get(
        '/api/v1/categories',
      );
      const categories = await getCategoriesResponse.json();
      const categorySlug = categories[0].slug;

      const response = await request.get(
        `/api/v1/categories/slug/${categorySlug}`,
        {
          failOnStatusCode: true,
        },
      );
      const data = await response.json();

      await test.step('Validate GET/ category by slug response schema', async () => {
        const categoryBySlugSchema = z.object({
          id: z.number().int().positive(),
          name: z.string().min(1),
          image: z.url(),
          slug: z.string().min(1),
          creationAt: z.string().min(1),
          updatedAt: z.string().min(1),
        });
        const result = categoryBySlugSchema.safeParse(data);
        expect(result.success).toBeTruthy();
      });
    },
  );

  test(
    'Should return all products by category',
    {
      tag: '@get',
    },
    async ({ request }) => {
      // in before all hook we create a category without products,
      // so in this request we use an existing category with already added products
      const getCategoriesResponse = await request.get(
        '/api/v1/categories',
      );
      const categories = await getCategoriesResponse.json();
      const categoryId = categories[0].id;

      const response = await request.get(
        `/api/v1/categories/${categoryId}/products`,
        {
          failOnStatusCode: true,
        },
      );
      const data = await response.json();

      await test.step('Validate GET/ all products by category response schema', async () => {
        const productsByCategorySchema = z.array(
          z.object({
            id: z.number().positive(),
            title: z.string().min(1),
            slug: z.string().min(1),
            price: z.number().nonnegative(),
            description: z.string().min(1),

            category: z.object({
              id: z.number().positive(),
              name: z.string().min(1),
              slug: z.string().min(1),
              image: z.string(),
              creationAt: z.string(),
              updatedAt: z.string(),
            }),

            images: z.array(z.string()),
            creationAt: z.string(),
            updatedAt: z.string(),
          }),
        );

        const result = productsByCategorySchema.safeParse(data);
        expect(result.success).toBeTruthy();
      });
    },
  );
});
