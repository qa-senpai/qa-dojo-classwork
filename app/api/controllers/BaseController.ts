/**
 * BaseController — базовий клас для всіх API-контролерів.
 *
 * КОНЦЕПЦІЯ — Успадкування (Inheritance):
 * Кожен конкретний контролер (ProductsController, UserController тощо)
 * розширює BaseController через `extends`. Це означає:
 *   - Дочірній клас автоматично отримує всі поля і методи батьківського.
 *   - `this.request` доступний у будь-якому контролері без повторного оголошення.
 *   - Спільна логіка (обробка помилок, парсинг JSON) пишеться один раз тут,
 *     а не дублюється в кожному контролері.
 *
 * КОНЦЕПЦІЯ — Інкапсуляція (Encapsulation):
 * Модифікатори доступу визначають, хто може читати або змінювати поле:
 *
 *   private   — лише сам клас (навіть дочірні не бачать)
 *   protected — сам клас і всі дочірні класи (але не зовні)
 *   public    — всі (за замовчуванням у TypeScript)
 *
 * `request` оголошений як `protected`, бо:
 *   - Дочірні контролери потребують доступу до нього (`this.request.get(...)`).
 *   - Зовні (у тесті) контролер повинен надавати лише бізнес-методи
 *     (`getProducts`, `createUser`), а не сирий `request`.
 *     Якби `request` був `public` — тест міг би обійти контролер і
 *     звернутись до API напряму, порушуючи абстракцію.
 *
 * HTTP-методи нижче оголошені як `protected` з тієї ж причини:
 * вони — деталь реалізації для дочірніх класів, а не публічний API.
 */

import { APIRequestContext, APIResponse } from '@playwright/test';

export class BaseController {
  protected request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }
}
