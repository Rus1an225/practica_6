const { test, expect } = require('@playwright/test');
const { BooksPage } = require('../pages/BooksPage');
const { mockBooksList, mockBooksListError, mockBook } = require('../helpers/mocks');

// Тест 1. «Пустой список → заглушка»
test('Пустой список: заглушка видна, ошибок нет', async ({ page }) => {
  await mockBooksList(page, []);
  const booksPage = new BooksPage(page);
  await booksPage.goto();

  await expect(booksPage.empty).toBeVisible();
  await expect(booksPage.items).toHaveCount(0);
  await expect(booksPage.error).toBeHidden();
  await expect(booksPage.loading).toBeHidden();
});

// Тест 2. «Две книги → правильные данные в карточках»
test('Две книги: данные в карточках корректны', async ({ page }) => {
  await mockBooksList(page, [
    { id: 1, title: 'Clean Code', author: 'Robert Martin', year: 2008 },
    { id: 2, title: 'DDD', author: 'Eric Evans', year: 2003 },
  ]);
  const booksPage = new BooksPage(page);
  await booksPage.goto();

  await expect(booksPage.items).toHaveCount(2);

  const cleanCode = booksPage.itemByTitle('Clean Code');
  await expect(cleanCode).toContainText('Robert Martin');
  await expect(cleanCode).toContainText('2008');

  const ddd = booksPage.itemByTitle('DDD');
  await expect(ddd.locator('[data-testid="book-link"]'))
    .toHaveAttribute('href', '/book.html?id=2');
});

// Тест 3. «500 → сообщение об ошибке»
test('Ошибка сервера: показано сообщение', async ({ page }) => {
  await mockBooksListError(page, 500);
  const booksPage = new BooksPage(page);
  await booksPage.goto();

  await expect(booksPage.error).toBeVisible();
  await expect(booksPage.error).toHaveText('Не удалось загрузить книги');
  await expect(booksPage.items).toHaveCount(0);
  await expect(booksPage.loading).toBeHidden();
});

// Тест 4. «Клик на книгу → переход на /book.html?id=X»
test('Клик на книгу открывает её страницу', async ({ page }) => {
  await mockBooksList(page, [{ id: 42, title: 'DDD', author: 'Eric Evans', year: 2003 }]);
  await mockBook(page, { id: 42, title: 'DDD', author: 'Eric Evans', year: 2003 });
  const booksPage = new BooksPage(page);
  await booksPage.goto();

  await booksPage.openBook('DDD');

  await expect(page).toHaveURL(/\/book\.html\?id=42$/);
});
