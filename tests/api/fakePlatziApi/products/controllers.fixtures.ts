import { test as base, request } from '@playwright/test';
import { CategoriesController } from '../../../../app/api/controllers/Categories/CategoriesController';
import { LocationController } from '../../../../app/api/controllers/Location/LocationController';
import { ProductsController } from '../../../../app/api/controllers/Products/ProductsController';
import { UserController } from '../../../../app/api/controllers/User/UserController';
import { ApiClient } from '../../../../app/api/ApiClient';

type Fixtures = {
  categoriesController: CategoriesController;
  locationController: LocationController;
  productsController: ProductsController;
  userController: UserController;
  apiClient: ApiClient;
};

export const test = base.extend<Fixtures>({
  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },

  categoriesController: async ({ request }, use) => {
    await use(new CategoriesController(request));
  },

  locationController: async ({ request }, use) => {
    await use(new LocationController(request));
  },

  productsController: async ({ request }, use) => {
    await use(new ProductsController(request));
  },

  userController: async ({ request }, use) => {
    await use(new UserController(request));
  },
});
