import { test, expect } from '@playwright/test';
import { title } from 'node:process';
import * as z from 'zod';

test.describe('Categories API', { tag: ['@category'] }, () => {
  let categoryId: number;

  // create category before each test and delete after
  test.beforeEach(async ({ request }) => {
    const createData = {
      name: 'Test Category ' + Math.floor(Math.random() * 1000),
      image: 'https://placeimg.com/640/480/any',
    };
    const response = await request.post(
      'https://api.escuelajs.co/api/v1/categories',
      {
        data: createData,
      },
    );
    const data = await response.json();
    categoryId = data.id;
  });

  test.afterEach(async ({ request }) => {
    if (categoryId) {
      await request.delete(
        `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
      );
    }
  });

  test('get all categories', async ({ request }) => {
    const response = await request.get(
      'https://api.escuelajs.co/api/v1/categories',
      {
        failOnStatusCode: true,
      },
    );
    await expect(response).toBeOK();

    const data = await response.json();
    expect(Array.isArray(data)).toBe(true);

    const item = data[0];
    expect(item).toMatchObject({
      id: expect.any(Number),
      name: expect.any(String),
      slug: expect.any(String),
      image: expect.any(String),
    });
  });

  test('categories schema validation', async ({ request }) => {
    const response = await request.get(
      'https://api.escuelajs.co/api/v1/categories',
      {
        failOnStatusCode: true,
      },
    );
    const data = await response.json();

    const categorySchema = z.object({
      id: z.number(),
      name: z.string(),
      slug: z.string(),
      image: z.string(),
    });
    const categoriesArraySchema = z.array(categorySchema);
    categoriesArraySchema.parse(data);
  });

  test('get single category by id', async ({ request }) => {
    const response = await request.get(
      `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
      {
        failOnStatusCode: true,
      },
    );
    await expect(response).toBeOK();

    const data = await response.json();
    expect(data).toMatchObject({
      id: expect.any(Number),
      name: expect.any(String),
      slug: expect.any(String),
      image: expect.any(String),
    });
  });

  test('get single category schema validation', async ({ request }) => {
    const response = await request.get(
      `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
      {
        failOnStatusCode: true,
      },
    );
    const data = await response.json();

    const categorySchema = z.object({
      id: z.number(),
      name: z.string(),
      slug: z.string(),
      image: z.string(),
    });
    categorySchema.parse(data);
  });

  test('get single category by slug', async ({ request }) => {
    // сcreate category in beforeEach, get its id and name
    const categoryResponse = await request.get(
      `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
      {
        failOnStatusCode: true,
      },
    );
    const category = await categoryResponse.json();

    const slug = category.slug;
    const response = await request.get(
      `https://api.escuelajs.co/api/v1/categories/slug/${slug}`,
      {
        failOnStatusCode: true,
      },
    );
    await expect(response).toBeOK();
    const responseJson = await response.json();

    const data = await response.json();
    expect(data).toMatchObject({
      id: expect.any(Number),
      name: expect.any(String),
      slug: expect.any(String),
      image: expect.any(String),
    });
  });

  test('get single category by slug schema validation', async ({ request }) => {
    // с
    const categoryResponse = await request.get(
      `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
      {
        failOnStatusCode: true,
      },
    );
    const category = await categoryResponse.json();

    const slug = category.slug; // use slug from created category
    const response = await request.get(
      `https://api.escuelajs.co/api/v1/categories/slug/${slug}`,
      {
        failOnStatusCode: true,
      },
    );
    const data = await response.json();
    const categorySchema = z.object({
      id: z.number(),
      name: z.string(),
      slug: z.string(),
      image: z.string(),
    });
    categorySchema.parse(data);
  });

  test('create category', async ({ request }) => {
    const createData = {
      name: 'New Category ' + Math.floor(Math.random() * 1000),
      image: 'https://placeimg.com/640/480/any',
    };

    const response = await request.post(
      'https://api.escuelajs.co/api/v1/categories',
      {
        failOnStatusCode: true,
        data: createData,
      },
    );

    await expect(response).toBeOK();
    const data = await response.json();

    expect(data).toMatchObject({
      id: expect.any(Number),
      name: expect.any(String),
      slug: expect.any(String),
      image: expect.any(String),
    });
  });

  test('create category schema validation', async ({ request }) => {
    const createData = {
      name: 'New Category ' + Math.floor(Math.random() * 1000),
      image: 'https://placeimg.com/640/480/any',
    };

    const response = await request.post(
      'https://api.escuelajs.co/api/v1/categories',
      {
        failOnStatusCode: true,
        data: createData,
      },
    );

    const data = await response.json();

    const categorySchema = z.object({
      id: z.number(),
      name: z.string(),
      slug: z.string(),
      image: z.string(),
    });
    categorySchema.parse(data);
  });

  test('update category', async ({ request }) => {
    const updateData = {
      name: 'Updated Category ' + Math.floor(Math.random() * 1000),
      image: 'https://placeimg.com/640/480/any',
    };

    const response = await request.put(
      `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
      {
        failOnStatusCode: true,
        data: updateData,
      },
    );

    await expect(response).toBeOK();
    const data = await response.json();

    expect(data).toMatchObject({
      id: expect.any(Number),
      name: expect.any(String),
      slug: expect.any(String),
      image: expect.any(String),
    });
  });

  test('update category schema validation', async ({ request }) => {
    const updateData = {
      name: 'Updated Category ' + Math.floor(Math.random() * 1000),
      image: 'https://placeimg.com/640/480/any',
    };

    const response = await request.put(
      `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
      {
        failOnStatusCode: true,
        data: updateData,
      },
    );
    const data = await response.json();
    const categorySchema = z.object({
      id: z.number(),
      name: z.string(),
      slug: z.string(),
      image: z.string(),
    });
    categorySchema.parse(data);
  });

  test('delete category', async ({ request }) => {
    const response = await request.delete(
      `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
    );
    await expect(response).toBeOK();

    const data = await response.json();
    expect(data).toBe(true);
  });

  test('delete category schema validation', async ({ request }) => {
    const response = await request.delete(
      `https://api.escuelajs.co/api/v1/categories/${categoryId}`,
    );

    const data = await response.json();
    const deleteSchema = z.boolean();
    deleteSchema.parse(data);
  });

  test('get all products in category', async ({ request }) => {
    // create category
    const category = await test.step('Create category', async () => {
      const response = await request.post(
        'https://api.escuelajs.co/api/v1/categories',
        {
          data: {
            name: 'New Category ' + Math.floor(Math.random() * 1000),
            image: 'https://placeimg.com/640/480/any',
          },
        },
      );
      const data = await response.json();
      return data;
    });

    // сcreate product in this category
    const product = await test.step('Create product in category', async () => {
      const response = await request.post(
        'https://api.escuelajs.co/api/v1/products',
        {
          data: {
            title: 'Test Product ' + Math.floor(Math.random() * 1000),
            price: 100,
            description: 'Description',
            images: ['https://placeimg.com/640/480/any'],
            categoryId: category.id, // use the new category
          },
        },
      );
      const data = await response.json();
      return data;
    });

    const response = await request.get(
      `https://api.escuelajs.co/api/v1/categories/${category.id}/products`,
      { failOnStatusCode: true },
    );
    await expect(response).toBeOK();

    const products = await response.json();
    expect(products.length).toBeGreaterThan(0);
    const firstProduct = products[0];
    expect(firstProduct).toBeDefined();

    expect(firstProduct).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        title: expect.any(String),
        slug: expect.any(String),
        price: expect.any(Number),
        description: expect.any(String),
        category: expect.objectContaining({
          id: expect.any(Number),
          name: expect.any(String),
          image: expect.any(String),
          slug: expect.any(String),
        }),
        images: expect.any(Array),
      }),
    );
  });
});

test('get all products in category schema validation', async ({ request }) => {
  const category = await test.step('Create category', async () => {
    const response = await request.post(
      'https://api.escuelajs.co/api/v1/categories',
      {
        data: {
          name: 'New Category ' + Math.floor(Math.random() * 1000),
          image: 'https://placeimg.com/640/480/any',
        },
      },
    );
    const data = await response.json();
    return data;
  });

  const product = await test.step('Create product in category', async () => {
    const response = await request.post(
      'https://api.escuelajs.co/api/v1/products',
      {
        data: {
          title: 'Test Product ' + Math.floor(Math.random() * 1000),
          price: 100,
          description: 'Description',
          images: ['https://placeimg.com/640/480/any'],
          categoryId: category.id,
        },
      },
    );
    const data = await response.json();
    return data;
  });

  const response = await request.get(
    `https://api.escuelajs.co/api/v1/categories/${category.id}/products`,
    { failOnStatusCode: true },
  );
  const data = await response.json();

  const productSchema = z.object({
    id: z.number(),
    title: z.string(),
    slug: z.string(),
    price: z.number(),
    description: z.string(),
    category: z.object({
      id: z.number(),
      name: z.string(),
      slug: z.string(),
      image: z.string(),
    }),
    images: z.array(z.string()),
  });

  const productsArraySchema = z.array(productSchema);

  productsArraySchema.parse(data);
});
