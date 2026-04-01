import { test, expect, APIResponse } from '@playwright/test';
import {
  ProductsController,
  SuccessProductResponse,
} from '../../../../app/api/controllers/ProductsController';
import { productsSchema } from '../../../../app/api/schemas/products.schema';
import { Product } from '../../../../app/api/types/Products';

test.describe('Products API CRUD Operations', () => {
  test('should follow products schema', async ({ request }) => {
    // Arrange
    const productsController = new ProductsController(request);

    // Act
    const response = await productsController.getProducts();

    // Assert
    const data = await response.json();

    // Response body should be an object representing the product with the requested ID
    // expect(data).toHaveProperty('id');
    // expect(data).toHaveProperty('title');
    // expect(data).toHaveProperty('price');
    // expect(data).toHaveProperty('description');
  });

  test('create product, should be created', async ({ request }) => {
    // Arrange
    const productsController = new ProductsController(request);

    const productData = {
      title: 'Test Product1' + Math.floor(Math.random() * 1000),
      price: 29.99,
      description: 'A test product for API testing',
      categoryId: 768,
      images: ['https://i.imgur.com/1twoaDy.jpeg'],
    };

    // Act
    const { response } = (await productsController.createProduct(
      productData,
    )) as SuccessProductResponse;

    // Assert
    await test.step('Assertions', async () => {
      expect(response.status()).toBe(201);

      const json = await response.json();
      expect(json).toHaveProperty('title', productData.title);
      expect(json).toHaveProperty('price', productData.price);
      expect(json).toHaveProperty('description', productData.description);
    });
  });

  test('update  product, should be updated', async ({ request }) => {
    // Arrange
    const productsController = new ProductsController(request);

    const productData: Product = {
      title: 'Test Product1' + Math.floor(Math.random() * 1000),
      price: 29.99,
      description: 'A test product for API testing',
      categoryId: 768,
      images: ['https://i.imgur.com/1twoaDy.jpeg'],
    };

    const { id } = (await productsController.createProduct(
      productData,
    )) as SuccessProductResponse;

    // Act
    const { response, json } = (await productsController.updateProduct(id, {
      description: 'test',
      images: ['https://i.imgur.com/1twoaDy.jpeg'],
    })) as SuccessProductResponse;

    // Assert
    await test.step('Assertions', async () => {
      expect(response.status()).toBe(200);
      expect(json).toHaveProperty('description', 'test');
    });
  });

  test('delete  product, should be deleted', async ({ request }) => {
    // Arrange
    const productsController = new ProductsController(request);

    const productData: Product = {
      title: 'Test Product1' + Math.floor(Math.random() * 1000),
      price: 29.99,
      description: 'A test product for API testing',
      categoryId: 768,
      images: ['https://i.imgur.com/1twoaDy.jpeg'],
    };

    const { id } = (await productsController.createProduct(
      productData,
    )) as SuccessProductResponse;

    // Act
    let response = await productsController.deleteProduct(id);

    // Assert
    await test.step('Assertions', async () => {
      expect(response).toBeOK();

      response = (await productsController.getProductById(id)) as APIResponse;
      expect(response.status()).toBe(404);
    });
  });
});
