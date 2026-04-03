/**
 * Типи TypeScript для роботи з користувачами через API.
 *
 * КОНЦЕПЦІЯ — Розділення типів запиту і відповіді:
 * API зазвичай приймає одну структуру даних (запит) і повертає іншу (відповідь).
 * Тому тут кілька окремих типів:
 *   - `User`           — тіло запиту (що відправляємо на сервер)
 *   - `UserResponse`   — відповідь на POST (що сервер повертає після створення)
 *   - `UserUpdated`    — відповідь на PUT/GET (що сервер повертає після оновлення або отримання)
 *   - `EmailCheckRequest` — запит для перевірки доступності email
 *   - `EmailCheckResponse` — відповідь на перевірку email
 */

/**
 * User — тіло запиту для створення або оновлення користувача.
 *
 * Всі поля опціональні (`?`), бо:
 * - При оновленні (PUT) можна передати лише ті поля, що змінились.
 * - Контролер використовує цей тип і для create, і для update.
 */
export type User = {
  name?: string;
  email?: string;
  password?: string;
  avatar?: string; // URL to user's profile image
  role?: 'customer' | 'admin'; // Only these two roles are supported
};

/**
 * UserResponse — відповідь сервера після POST /users (створення).
 *
 * Включає всі поля що генеруються сервером:
 * - `id` — з'являється лише у відповіді (сервер генерує)
 * - `role` — сервер встановлює за замовчуванням "customer" якщо не вказано
 */
export type UserResponse = {
  id: number;
  name: string;
  email: string;
  password: string;
  avatar: string;
  role: 'customer' | 'admin';
};

/**
 * UserUpdated — відповідь сервера після PUT /users/:id або GET /users/:id.
 *
 * Ідентична до UserResponse для цього API.
 */
export type UserUpdated = {
  id: number;
  name: string;
  email: string;
  password: string;
  avatar: string;
  role: 'customer' | 'admin';
};

/**
 * EmailCheckRequest — тіло запиту для перевірки доступності email.
 *
 * Використовується для POST /users/is-available
 */
export type EmailCheckRequest = {
  email: string;
};

/**
 * EmailCheckResponse — відповідь на перевірку доступності email.
 *
 * `isAvailable: false` означає що email вже зареєстрований
 * `isAvailable: true` означає що email доступний для реєстрації
 */
export type EmailCheckResponse = {
  isAvailable: boolean;
};
