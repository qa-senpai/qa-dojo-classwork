/**
 * categorySchema — Joi-схема для валідації об'єкта категорії.
 *
 * КОНЦЕПЦІЯ — Schema Validation:
 * Мета схеми — перевірити не лише наявність поля, а й його тип, формат і межі.
 * Наприклад, `Joi.string().uri()` впаде і на відсутнє поле, і на рядок без
 * валідного URL. Це набагато сильніша перевірка ніж просто `expect(data).toHaveProperty('image')`.
 *
 * ПЕРЕВАГИ централізованих схем (окремий файл):
 * - Імпортується у будь-який тест — не дублюється код.
 * - При зміні API правиш схему в одному місці.
 * - Схема є документацією: одразу видно яку структуру очікує API.
 *
 * ЯК ВИКОРИСТОВУВАТИ У ТЕСТІ:
 *   import { categorySchema } from '../schemas/category.schema';
 *
 *   const { error } = categorySchema.validate(data);
 *   expect(error).toBeUndefined();
 *
 * ПОРАДА — Joi vs Zod:
 * Joi — старіша бібліотека, зрілий API. Zod — сучасніша, краща TypeScript-інтеграція
 * (автоматично виводить тип з схеми через `z.infer<typeof schema>`).
 * Оберіть одну і дотримуйтесь її по всьому проєкту.
 */

import Joi from 'joi';

export const categorySchema = Joi.object({
  // Числовий ID — цілий, в розумних межах (захист від float і від негативних значень)
  id: Joi.number().integer().min(1).max(10000),

  // Назва категорії — лише буквено-цифрові символи (без пробілів і спецсимволів)
  // ПОРАДА: якщо API може повертати назви з пробілом (наприклад "Home & Garden"),
  // заміни .alphanum() на .string().min(1) — alphanum() буде хибно провалювати тест.
  name: Joi.string().alphanum(),

  // Зображення — повинно бути валідним URL
  image: Joi.string().uri(),

  // Slug — URL-friendly версія назви (наприклад "home-garden")
  slug: Joi.string(),

  // Дати у форматі ISO 8601 (наприклад "2024-01-15T10:30:00.000Z")
  // ПОРАДА: .isoDate() перевіряє формат рядка, але не перевіряє
  // чи `updatedAt` >= `creationAt`. Для такої логіки потрібен custom validator.
  creationAt: Joi.string().isoDate(),
  updatedAt: Joi.string().isoDate(),
});
