/**
 * ProductsController — клас, що інкапсулює всі HTTP-запити до ендпоінту /products.
 *
 * КОНЦЕПЦІЯ — Page Object Model (POM) для API:
 * Так само як у UI-тестах Page Object приховує деталі взаємодії зі сторінкою,
 * тут Controller приховує деталі HTTP-запитів. Тест просто викликає
 * `controller.createProduct(data)` і не знає, як саме це реалізовано.
 *
 * ПЕРЕВАГИ:
 * - Один рядок у тесті замість 5-10 (post + json + error handling).
 * - Якщо ендпоінт зміниться — правиш лише тут, а не в кожному тесті.
 * - Логіку обробки відповіді (парсинг JSON, витяг id) пишеш один раз.
 *
 * ПОРАДА:
 * Розширюй цей клас — додай сюди методи для patch (часткового оновлення),
 * фільтрації (?title=...&price=...) тощо, і тести залишаться чистими.
 */

import { Product, ProductResponse, ProductUpdated } from './Products';
import { BaseController } from '../BaseController';

export class ProductsController extends BaseController {
  /**
   * `request` — об'єкт Playwright для виконання HTTP-запитів.
   * Передається з тесту через конструктор, щоб контролер працював
   * у тому ж контексті (з тими ж cookies, заголовками і baseURL).
   *
   * ПОРАДА: Ніколи не створюй `request.newContext()` всередині контролера —
   * це створить ізольований контекст без налаштувань проєкту (baseURL, headers).
   */

  /**
   * `endpoint` — базовий шлях до ресурсу.
   * Зберігається як властивість класу, щоб не дублювати рядок у кожному методі.
   *
   * ПОРАДА: Використовуй відносний шлях (без домену), тоді baseURL з
   * playwright.config.ts застосується автоматично і можна легко переключати
   * між середовищами (dev / staging / prod) через змінну оточення.
   */
  endpoint: string = '/api/v1/products';

  /**
   * Конструктор приймає `request` і зберігає його у властивість.
   * Це стандартний Dependency Injection (DI) — залежність передається
   * ззовні, а не створюється всередині. Завдяки цьому легко підмінити
   * контекст у тесті (наприклад, авторизований vs неавторизований).
   */

  // ─── CRUD методи ────────────────────────────────────────────────────────────

  /**
   * createProduct — POST /api/v1/products
   *
   * Опція `isErrorExpected` дозволяє одному методу покривати два сценарії:
   *  - Успішне створення → повертає { response, json, id }
   *  - Очікувана помилка → повертає просто response (без парсингу JSON,
   *    бо тіло помилки має іншу структуру ніж тіло успіху)
   *
   * ПОРАДА: Цей підхід зручний, але ускладнює типізацію (union return type).
   * Альтернатива — розділити на два методи: `createProduct` і `createProductExpectError`.
   * Це більш явно і не потребує type assertion (as SuccessProductResponse) у тестах.
   */
  async createProduct(productData: Product) {
    const response = await this.request.post(this.endpoint, {
      data: productData,
      failOnStatusCode: true,
    });

    const json = await response.json();
    const id = json.id;

    return { response, json, id };
  }

  async createProductWithError(productData: Product) {
    const response = await this.request.post(this.endpoint, {
      data: productData,
      failOnStatusCode: false,
    });

    return response;
  }
  /**
   * getProducts — GET /api/v1/products
   *
   * Повертає сирий `response` (без парсингу), бо тест сам вирішує,
   * що з ним робити: перевіряти статус, парсити JSON або валідувати схему.
   *
   * ПОРАДА: `failOnStatusCode: true` тут доречний — GET списку не повинен
   * повертати помилку в нормальних умовах. Якщо поверне 5xx — тест одразу впаде
   * з чітким повідомленням, а не з криптичною помилкою парсингу JSON.
   */
  async getProducts() {
    const response = await this.request.get(this.endpoint, {
      failOnStatusCode: true,
    });

    return response;
  }

  /**
   * getProductById — GET /api/v1/products/:id
   *
   * Template literal (`${id}`) для побудови URL — стандартний підхід.
   * Альтернатива: передавати params окремо → `{ params: { id } }`,
   * але для path parameters (не query) template literal зрозуміліший.
   */
  async getProductById(
    id: number,
    options: { isErrorExpected: boolean } = { isErrorExpected: false },
  ) {
    const response = await this.request.get(`${this.endpoint}/${id}`, {
      failOnStatusCode: false,
    });

    if (options.isErrorExpected === true) {
      return response;
    }

    // `as ProductUpdated` — type assertion: явно вказуємо TypeScript, яку структуру
    // очікуємо. Це не валідація під час виконання — якщо API поверне інше,
    // помилку побачиш лише у тесті через expect(). Для справжньої валідації
    // використовуй zod.parse() або joi.validate().
    const json = (await response.json()) as ProductUpdated;

    return { response, json };
  }

  /**
   * updateProduct — PUT /api/v1/products/:id
   *
   * PUT замінює весь ресурс (повне оновлення).
   * Якщо потрібне часткове оновлення — використовуй PATCH.
   *
   * ПОРАДА: Додай сюди окремий метод `patchProduct` з `this.request.patch(...)`,
   * щоб тести для часткового оновлення були так само чистими.
   */
  async updateProduct(id: number, productData: Product) {
    const response = await this.request.put(`${this.endpoint}/${id}`, {
      data: productData,
      failOnStatusCode: false,
    });

    const json = (await response.json()) as ProductUpdated;

    return { response, json };
  }

  /**
   * deleteProduct — DELETE /api/v1/products/:id
   *
   * `failOnStatusCode: true` — якщо видалення повернуло помилку,
   * тест одразу впаде. Це правильно для happy path (очікуємо успіх).
   * Для тесту "видалення неіснуючого продукту" потрібен окремий метод
   * або опція `isErrorExpected`, як у createProduct.
   */
  async deleteProduct(id: number) {
    const response = await this.request.delete(`${this.endpoint}/${id}`, {
      failOnStatusCode: true,
    });

    return response;
  }
}
