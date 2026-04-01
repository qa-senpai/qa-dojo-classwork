/**
 * productsSchema — Joi-схема для валідації масиву продуктів (відповідь GET /products).
 *
 * СТРУКТУРА ВІДПОВІДІ API:
 * GET /api/v1/products повертає масив об'єктів, кожен з яких містить
 * вкладений об'єкт `category`. Схема відображає цю структуру точно.
 *
 * КОМПОЗИЦІЯ СХЕМ:
 * `categorySchema` імпортується з окремого файлу і використовується як
 * вкладена схема для поля `category`. Це принцип DRY (Don't Repeat Yourself):
 * схема категорії визначена один раз і повторно використовується тут,
 * а також може використовуватись у схемах для GET /categories тощо.
 *
 * ЯК ВИКОРИСТОВУВАТИ У ТЕСТІ:
 *   import { productsSchema } from '../schemas/products.schema';
 *
 *   const response = await request.get('/api/v1/products');
 *   const data = await response.json();
 *
 *   const { error } = productsSchema.validate(data);
 *   expect(error).toBeUndefined();  // якщо error є — Joi поверне детальне повідомлення
 *
 * ПОРАДА — обробка помилки валідації:
 * Якщо тест падає, додай логування щоб побачити деталі:
 *   if (error) console.log(error.details);
 * Joi поверне масив з точним описом: яке поле, яке значення, яке правило порушено.
 *
 * ПОРАДА — строгий режим:
 * За замовчуванням Joi дозволяє додаткові поля у об'єкті (те що не описано в схемі).
 * Щоб заборонити зайві поля (наприклад, API почав повертати нове поле і ти хочеш про це знати):
 *   Joi.object({ ... }).options({ allowUnknown: false })
 * або глобально через `productsSchema.validate(data, { allowUnknown: false })`.
 */

import Joi from 'joi';
import { categorySchema } from './category.schema';

export const productsSchema = Joi.array().items(
  Joi.object({
    // Унікальний ідентифікатор продукту
    id: Joi.number().integer().min(1).max(10000),

    // Назва продукту — будь-який непорожній рядок
    title: Joi.string(),

    // Slug може бути порожнім рядком — тому .allow('')
    // ПОРАДА: якщо порожній slug є помилкою на твій погляд, прибери .allow('')
    // і тест буде ловити такі випадки автоматично.
    slug: Joi.string().allow(''),

    // Ціна — будь-яке число (включно з дробовими). Joi.number() дозволяє і int, і float.
    // ПОРАДА: для обмеження додай .positive() (ціна не може бути від'ємною)
    // або .min(0.01) (ціна не може бути нульовою).
    price: Joi.number(),

    // Опис — рядок від 1 до 1000 символів
    description: Joi.string().min(1).max(1000),

    // Вкладена схема категорії — імпортована з category.schema.ts
    category: categorySchema,

    // Масив URL зображень
    // ПОРАДА: якщо зображення завжди повинні бути валідними URL,
    // заміни Joi.string() на Joi.string().uri() для більш строгої перевірки.
    images: Joi.array().items(Joi.string()),

    // Дати у форматі ISO 8601
    creationAt: Joi.string().isoDate(),
    updatedAt: Joi.string().isoDate(),
  }),
);
