/**
 * Типи TypeScript для роботи з категоріями через API.
 *
 * КОНЦЕПЦІЯ — Розділення типів запиту і відповіді:
 * API зазвичай приймає одну структуру даних (запит) і повертає іншу (відповідь).
 * Тому тут три окремих типи:
 *   - `Category`         — тіло запиту (що відправляємо на сервер)
 *   - `CategoryResponse` — відповідь на POST (що сервер повертає після створення)
 *   - `CategoryUpdated`  — відповідь на PUT/GET (що сервер повертає після оновлення або отримання)
 */

/**
 * Category — тіло запиту для створення або оновлення категорії.
 *
 * Всі поля опціональні (`?`), бо:
 * - При оновленні (PUT/PATCH) можна передати лише ті поля, що змінились.
 * - Контролер використовує цей тип і для create, і для update.
 */
export type Category = {
  name?: string;
  image?: string; // URL to category image
};

/**
 * CategoryResponse — відповідь сервера після POST /categories (створення).
 *
 * Включає всі поля що генеруються сервером:
 * - `id` — з'являється лише у відповіді (сервер генерує)
 * - `slug` — генерується сервером автоматично з `name`
 * - `creationAt`, `updatedAt` — генеруються сервером (опціональні)
 */
export type CategoryResponse = {
  id: number;
  name: string;
  slug: string;
  image: string;
  creationAt?: string;
  updatedAt?: string;
};

/**
 * CategoryUpdated — відповідь сервера після PUT /categories/:id або GET /categories/:id.
 *
 * Схожа на `CategoryResponse`, але без полів `creationAt` і `updatedAt`.
 * Це відображає реальну поведінку API згідно з документацією.
 */
export type CategoryUpdated = {
  id: number;
  name: string;
  slug: string;
  image: string;
};
