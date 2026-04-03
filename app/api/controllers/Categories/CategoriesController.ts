import { Category, CategoryResponse, CategoryUpdated } from './Categories';
import { BaseController } from '../BaseController';

export class CategoriesController extends BaseController {
  /**
   * `endpoint` — базовий шлях до ресурсу.
   * Зберігається як властивість класу, щоб не дублювати рядок у кожному методі.
   */
  endpoint: string = '/api/v1/categories';

  // ─── CRUD методи ────────────────────────────────────────────────────────────

  /**
   * createCategory — POST /api/v1/categories
   *
   * Створює нову категорію з переданими даними.
   */
  async createCategory(categoryData: Category) {
    const response = await this.request.post(this.endpoint, {
      data: categoryData,
      failOnStatusCode: true,
    });

    const json = await response.json();
    const id = json.id;

    return { response, json, id };
  }

  /**
   * createCategoryWithError — POST /api/v1/categories (з очікуванням помилки)
   *
   * Створює категорію з invalid даними для тестування error handling.
   */
  async createCategoryWithError(categoryData: Category) {
    const response = await this.request.post(this.endpoint, {
      data: categoryData,
      failOnStatusCode: false,
    });

    return response;
  }

  /**
   * getCategories — GET /api/v1/categories
   *
   * Повертає список всіх доступних категорій.
   */
  async getCategories() {
    const response = await this.request.get(this.endpoint, {
      failOnStatusCode: true,
    });

    return response;
  }

  /**
   * getCategoryById — GET /api/v1/categories/:id
   *
   * Отримує детальну інформацію про конкретну категорію за її ID.
   */
  async getCategoryById(
    id: number,
    options: { isErrorExpected: boolean } = { isErrorExpected: false },
  ) {
    const response = await this.request.get(`${this.endpoint}/${id}`, {
      failOnStatusCode: false,
    });

    if (options.isErrorExpected === true) {
      return response;
    }

    const json = (await response.json()) as CategoryUpdated;

    return { response, json };
  }

  /**
   * getCategoryBySlug — GET /api/v1/categories/slug/:slug
   *
   * Отримує детальну інформацію про конкретну категорію за її slug.
   * Унікальний метод для Categories API.
   */
  async getCategoryBySlug(
    slug: string,
    options: { isErrorExpected: boolean } = { isErrorExpected: false },
  ) {
    const response = await this.request.get(`${this.endpoint}/slug/${slug}`, {
      failOnStatusCode: false,
    });

    if (options.isErrorExpected === true) {
      return response;
    }

    const json = (await response.json()) as CategoryUpdated;

    return { response, json };
  }

  /**
   * updateCategory — PUT /api/v1/categories/:id
   *
   * Оновлює існуючу категорію повністю (PUT заміняє весь ресурс).
   */
  async updateCategory(
    id: number,
    categoryData: Category,
    options: { isErrorExpected: boolean } = { isErrorExpected: false },
  ) {
    const response = await this.request.put(`${this.endpoint}/${id}`, {
      data: categoryData,
      failOnStatusCode: false,
    });

    if (options.isErrorExpected === true) {
      return response;
    }

    const json = (await response.json()) as CategoryUpdated;

    return { response, json };
  }

  /**
   * deleteCategory — DELETE /api/v1/categories/:id
   *
   * Видаляє категорію з системи за її ID.
   * Повертає `true` при успішному видаленні.
   */
  async deleteCategory(id: number) {
    const response = await this.request.delete(`${this.endpoint}/${id}`, {
      failOnStatusCode: true,
    });

    return response;
  }

  /**
   * getProductsByCategory — GET /api/v1/categories/:id/products
   *
   * Отримує всі продукти що належать до конкретної категорії.
   * Додатковий метод, специфічний для Categories API.
   */
  async getProductsByCategory(id: number) {
    const response = await this.request.get(`${this.endpoint}/${id}/products`, {
      failOnStatusCode: true,
    });

    return response;
  }
}
