/**
 * ApiClient — єдина точка входу до всіх контролерів API.
 *
 * ПАТЕРН — Facade (Фасад):
 * ApiClient приховує складність ініціалізації контролерів і надає
 * простий, єдиний інтерфейс для роботи з API у тестах.
 * Замість того щоб у кожному тесті створювати окремі контролери вручну,
 * достатньо одного рядка:
 *
 *   const api = new ApiClient(request);
 *   await api.products.createProduct(data);
 *   await api.categories.getCategories();
 *
 * ПЕРЕВАГИ:
 *
 * 1. Єдина точка ініціалізації — `request` передається один раз у конструктор,
 *    а не в кожен контролер окремо. Всі контролери автоматично отримують
 *    той самий контекст (baseURL, headers, cookies).
 *
 * 2. Читабельність тестів — `api.products.getProducts()` читається як
 *    природна мова. Відразу зрозуміло з якою частиною API взаємодіє тест.
 *
 * 3. Масштабованість — додати новий ресурс (наприклад `api.orders`) означає
 *    лише додати одне поле і один рядок у конструктор. Всі існуючі тести
 *    не змінюються.
 *
 * 4. Підтримка — якщо змінюється спосіб ініціалізації контролерів
 *    (наприклад, додається авторизаційний токен), правиш лише тут.
 *
 * МІНУСИ:
 *
 * 1. Надмірна ініціалізація — всі контролери створюються навіть якщо тест
 *    використовує лише один. Для більшості тестів це не проблема,
 *    але у великих проєктах може сповільнити setup.
 *    Рішення: lazy initialization через getters:
 *      get products() { return this._products ??= new ProductsController(this.request); }
 *
 * 2. Прихована складність — новий розробник може не одразу зрозуміти,
 *    що за `api.products` стоїть цілий клас зі своєю логікою.
 *    Рішення: документація (як ця) і чіткі назви класів.
 *
 * 3. Порушення принципу єдиної відповідальності — ApiClient знає про всі
 *    контролери. При додаванні нового ресурсу потрібно змінювати цей файл.
 *    Рішення: auto-registration або конфігураційний об'єкт замість явних полів.
 */

import { APIRequestContext } from '@playwright/test';
import { CategoriesController } from './controllers/Categories/CategoriesController';
import { LocationController } from './controllers/Location/LocationController';
import { ProductsController } from './controllers/Products/ProductsController';
import { UserController } from './controllers/User/UserController';

export class ApiClient {
  categories: CategoriesController;
  location: LocationController;
  products: ProductsController;
  user: UserController;

  constructor(request: APIRequestContext) {
    this.categories = new CategoriesController(request);
    this.location = new LocationController(request);
    this.products = new ProductsController(request);
    this.user = new UserController(request);
  }
}
