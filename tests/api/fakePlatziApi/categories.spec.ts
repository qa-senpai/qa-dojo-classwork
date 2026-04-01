import { test, expect } from '@playwright/test';
import { date, object, z } from 'zod';

// CRUD CRETE READ UPDATE DELETE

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

let categoryId: string;

test.beforeEach(async ({ request }) => {
  const newCategory = {
    name: 'Test Category' + Math.floor(Math.random() * 1000),
    image: 'https://example.com/image.jpg',
  };
  const response = await request.post(
    'https://api.escuelajs.co/api/v1/categories',
    {
      data: newCategory,
    },
  );
  const data = await response.json();
  categoryId = data.id;
});

test.afterEach(async ({ request }) => {
  await request.delete(
    `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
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
        'https://api.escuelajs.co/api/v1/categories',
        {
          data: newCategory,
        },
      );
      const data = await response.json();

      test.step('Validate POST/ create new category response schema', async () => {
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

test.describe('PUT /categories', () => {
  test(
    'Should update a new category',
    {
      tag: '@update',
    },
    async ({ request }) => {
      const updatedCategory = {
        name: `Test Category + ${Math.random()}`,
        image: 'https://example.com/imageupdated.jpg',
      };

      const response = await request.put(
        `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
        {
          data: updatedCategory,
        },
      );
      const data = await response.json();

      test.step('Validate PUT/ update a category response schema', async () => {
        const updateCategorySchema = z.object({
          id: z.number().int().positive(),
          name: z.string().min(1),
          image: z.string().min(1),
          slug: z.string().min(1),
          creationAt: z.string().min(1),
          updatedAt: z.string().min(1),
        });
        const result = updateCategorySchema.safeParse(data);
        expect(result.success).toBeTruthy();
      });

      await test.step('Assertions for put request on endpoint /categories', async () => {
        expect(response.status()).toBe(200);
        expect(data).toHaveProperty('id');
        expect(data).toHaveProperty('name', updatedCategory.name);
        expect(data).toHaveProperty('slug');
        expect(data).toHaveProperty('image', updatedCategory.image);
        expect(data).toHaveProperty('creationAt');
        expect(data).toHaveProperty('updatedAt');
      });
    },
  );
});

test.describe('DELETE /categories', () => {
  test(
    'Should delete a category',
    {
      tag: '@delete',
    },
    async ({ request }) => {
      const deleteResponse = await request.delete(
        `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
      );
      expect(deleteResponse.status()).toBe(200);

      await test.step('Validate that error returns for get request for deleted category', async () => {
        const getCategoryResponse = await request.get(
          `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
        );
        expect(getCategoryResponse.status()).toBe(400); // should be 404
      });
    },
  );
});
