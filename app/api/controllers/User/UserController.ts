import { APIResponse } from '@playwright/test';
import {
  User,
  UserResponse,
  UserUpdated,
  EmailCheckRequest,
  EmailCheckResponse,
} from './User';
import { BaseController } from '../BaseController';

export class UserController extends BaseController {
  /**
   * `endpoint` — базовий шлях до ресурсу.
   * Зберігається як властивість класу, щоб не дублювати рядок у кожному методі.
   */
  endpoint: string = '/api/v1/users';

  // ─── CRUD методи ────────────────────────────────────────────────────────────

  /**
   * createUser — POST /api/v1/users
   *
   * Створює нового користувача з переданими даними.
   * Поля `name`, `email`, `password` та `avatar` обов'язкові при створенні.
   * Поле `role` опціональне - за замовчуванням встановлюється "customer".
   */
  async createUser(userData: User) {
    const response = await this.request.post(this.endpoint, {
      data: userData,
      failOnStatusCode: true,
    });

    const json = await response.json();
    const id = json.id;

    return { response, json, id };
  }

  /**
   * createUserWithError — POST /api/v1/users (з очікуванням помилки)
   *
   * Створює користувача з invalid даними для тестування error handling.
   */
  async createUserWithError(userData: User) {
    const response = await this.request.post(this.endpoint, {
      data: userData,
      failOnStatusCode: false,
    });

    return response;
  }

  /**
   * getUsers — GET /api/v1/users
   *
   * Повертає список всіх користувачів у системі.
   */
  async getUsers() {
    const response = await this.request.get(this.endpoint, {
      failOnStatusCode: true,
    });

    return response;
  }

  /**
   * getUserById — GET /api/v1/users/:id
   *
   * Отримує детальну інформацію про конкретного користувача за його ID.
   */
  async getUserById(id: number) {
    const response = await this.request.get(`${this.endpoint}/${id}`, {
      failOnStatusCode: true,
    });

    const json = (await response.json()) as UserUpdated;

    return { response, json };
  }

  /**
   * updateUser — PUT /api/v1/users/:id
   *
   * Оновлює існуючого користувача. Можна передавати лише ті поля, що змінились.
   * Інші атрибути залишаються незмінними.
   */
  async updateUser(id: number, userData: User) {
    const response = await this.request.put(`${this.endpoint}/${id}`, {
      data: userData,
      failOnStatusCode: false,
    });

    const json = (await response.json()) as UserUpdated;

    return { response, json };
  }

  /**
   * checkEmailAvailability — POST /api/v1/users/is-available
   *
   * Перевіряє чи доступний email для реєстрації.
   * Корисно для реалізації валідації email в реальному часі в формах реєстрації.
   *
   * @param email — email для перевірки
   * @returns `isAvailable: true` якщо email доступний, `false` якщо вже зареєстрований
   */
  async checkEmailAvailability(email: string) {
    const requestData: EmailCheckRequest = { email };

    const response = await this.request.post(`${this.endpoint}/is-available`, {
      data: requestData,
      failOnStatusCode: true,
    });

    const json = (await response.json()) as EmailCheckResponse;

    return { response, json };
  }

  /**
   * checkEmailAvailabilityWithError — POST /api/v1/users/is-available (з очікуванням помилки)
   *
   * Перевіряє email з invalid даними для тестування error handling.
   */
  async checkEmailAvailabilityWithError(email: string) {
    const requestData: EmailCheckRequest = { email };

    const response = await this.request.post(`${this.endpoint}/is-available`, {
      data: requestData,
      failOnStatusCode: false,
    });

    return response;
  }

  /**
   * deleteUser — DELETE /api/v1/users/:id
   *
   * УВАГА: Цей метод не документований в офіційній API документації Platzi Fake Store API.
   * Метод залишений як placeholder для можливих майбутніх реалізацій.
   * Використовуйте з обережністю і перевіряйте чи підтримується ендпоінт.
   */
  async deleteUser(id: number) {
    const response = await this.request.delete(`${this.endpoint}/${id}`, {
      failOnStatusCode: false, // Set to false since this endpoint might not exist
    });

    return response;
  }
}
