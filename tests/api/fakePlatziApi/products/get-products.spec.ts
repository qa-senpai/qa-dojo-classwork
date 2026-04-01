import { test, expect } from '@playwright/test';
import { productsSchema } from '../../../../app/api/schemas/products.schema';

/*
[
  {
    "id": 4,
    "title": "Handmade Fresh Table",
    "slug": "handmade-fresh-table",
    "price": 687,
    "description": "Andy shoes are designed to keeping in...",
    "category": {
      "id": 5,
      "name": "Others",
      "image": "https://placehold.co/600x400",
      "slug": "others"
    },
    "images": [
      "https://placehold.co/600x400",
      "https://placehold.co/600x400",
      "https://placehold.co/600x400"
    ]
  }
  // ...
]
*/

test.describe('Products API CRUD Operations', () => {
  test('should retrieve a list of products', async ({ request }) => {
    const response = await request.get('/api/v1/products');
    const data = await response.json();

    const { error } = productsSchema.validate(data);

    expect(error).toBeUndefined();
  });
});
