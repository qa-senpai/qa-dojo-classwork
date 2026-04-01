import { test, expect } from '@playwright/test';
import { z } from 'zod';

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

test.describe(
  'POST /categories',
  {
    tag: '@post',
  },
  () => {
    test('Should create a new category', async ({ request }) => {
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

      await test.step('Validate POST/ create new category response schema', async () => {
        const newCategorySchema = z.object({
          id: z.number().int().positive(),
          name: z.string(),
          image: z.string(),
          slug: z.string(),
          creationAt: z.string().min(1),
          updatedAt: z.string().min(1),
        });
        const result = newCategorySchema.safeParse(data);
        expect(result.success).toBeTruthy();
      });

      await test.step('Assertions for post request on endpoint /categories', async () => {
        expect(response.status()).toBe(201);
        expect(data).toHaveProperty('id');
        expect(data).toHaveProperty('name', newCategory.name);
        expect(data).toHaveProperty('slug');
        expect(data).toHaveProperty('image', newCategory.image);
        expect(data).toHaveProperty('creationAt');
        expect(data).toHaveProperty('updatedAt');
      });
    });
  },
);
