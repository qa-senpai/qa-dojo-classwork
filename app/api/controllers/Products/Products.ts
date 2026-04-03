/**
 * Типи TypeScript для роботи з продуктами через API.
 *
 * КОНЦЕПЦІЯ — Розділення типів запиту і відповіді:
 * API зазвичай приймає одну структуру даних (запит) і повертає іншу (відповідь).
 * Тому тут три окремих типи:
 *   - `Product`         — тіло запиту (що відправляємо на сервер)
 *   - `ProductResponse` — відповідь на POST (що сервер повертає після створення)
 *   - `ProductUpdated`  — відповідь на PUT/GET (що сервер повертає після оновлення або отримання)
 *
 * ПОРАДА — Joi/Zod vs TypeScript типи:
 * TypeScript типи перевіряються лише під час компіляції (статично).
 * Вони НЕ захищають від того, що API поверне несподівану структуру під час виконання.
 * Для перевірки реальних даних від API використовуй схеми (Joi або Zod).
 * Ідеально — генерувати TypeScript типи автоматично зі схем (наприклад, `z.infer<typeof schema>` у Zod).
 */

/**
 * Product — тіло запиту для створення або оновлення продукту.
 *
 * Всі поля опціональні (`?`), бо:
 * - При оновленні (PUT/PATCH) можна передати лише ті поля, що змінились.
 * - Контролер використовує цей тип і для create, і для update.
 *
 * ПОРАДА: Якщо create і update мають різні обов'язкові поля,
 * краще розділити на два типи:
 *   type CreateProductPayload = Required<Pick<Product, 'title' | 'price' | 'categoryId'>> & Partial<Product>
 *   type UpdateProductPayload = Partial<Product>
 * Це дозволить TypeScript ловити помилки коли забув передати обов'язкове поле.
 */
export type Product = {
  title?: string;
  price?: number;
  description?: string;
  // categoryId — ID категорії (не вкладений об'єкт, а лише число)
  // Сервер сам розширить це до повного об'єкта category у відповіді
  categoryId?: number;
};

export interface IProduct {
  title?: string;
  price?: number;
  description?: string;
  // categoryId — ID категорії (не вкладений об'єкт, а лише число)
  // Сервер сам розширить це до повного об'єкта category у відповіді
  categoryId?: number;
  images?: Array<string>;
}

/**
 * ProductResponse — відповідь сервера після POST /products (створення).
 *
 * Зверни увагу на відмінності від `Product` (запит):
 * - `id` — з'являється лише у відповіді (сервер генерує)
 * - `category` — повний об'єкт замість `categoryId`
 * - `slug`     — генерується сервером автоматично з `title`
 * - `creationAt`, `updatedAt` — генеруються сервером
 *
 * ПОРАДА: Поле `creationAt` і `updatedAt` — рядки у форматі ISO 8601.
 * Якщо потрібно порівнювати дати, перетворюй через `new Date(creationAt)`.
 */
export type ProductResponse = {
  id: number;
  title: string;
  slug: string;
  price: number;
  description: string;
  images: Array<string>;
  category: {
    id: number;
    name: string;
    image: string;
    slug: string;
  };
  creationAt: string;
  updatedAt: string;
};

/**
 * ProductUpdated — відповідь сервера після PUT /products/:id або GET /products/:id.
 *
 * Схожа на `ProductResponse`, але без полів `creationAt` і `updatedAt`.
 * Це відображає реальну поведінку цього конкретного API.
 *
 * ПОРАДА: Якщо API в майбутньому почне повертати дати і тут,
 * можна спростити до одного типу через розширення:
 *   type ProductUpdated = Omit<ProductResponse, 'creationAt' | 'updatedAt'>
 * Це краще ніж дублювати всі поля вручну.
 */
export type ProductUpdated = {
  id: number;
  title: string;
  slug: string;
  price: number;
  description: string;
  images: Array<string>;
  category: {
    id: number;
    name: string;
    image: string;
    slug: string;
  };
};
