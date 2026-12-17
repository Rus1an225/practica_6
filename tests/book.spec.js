const { test, expect } = require('@playwright/test');
const { BookPage } = require('../pages/BookPage');
const { mockBook, mockBooksList } = require('../helpers/mocks');

// Тест 1. «Книга отображается полностью»
test('Книга отображается полностью', async ({ page }) => {
  await mockBook(page, { id: 1, title: 'Clean Code', author: 'Robert Martin', year: 2008 });
  const bookPage = new BookPage(page);
  await bookPage.goto(1);

  await expect(bookPage.title).toHaveText('Clean Code');
  await expect(bookPage.author).toHaveText('Robert Martin');
  await expect(bookPage.year).toHaveText('2008');
  await expect(bookPage.content).toBeVisible();
  await expect(bookPage.loading).toBeHidden();
  await expect(bookPage.error).toBeHidden();
});

// Тест 2. «Год отсутствует → показываем "—"»
test('Год отсутствует: показывается тире', async ({ page }) => {
  await mockBook(page, { id: 1, title: 'Clean Code', author: 'Robert Martin', year: null });
  const bookPage = new BookPage(page);
  await bookPage.goto(1);

  await expect(bookPage.year).toHaveText('—');
});

// Тест 3. «Ссылка "← К списку" ведёт на /books.html»
test('Обратная ссылка ведёт на список книг', async ({ page }) => {
  await mockBook(page, { id: 1, title: 'Clean Code', author: 'Robert Martin', year: 2008 });
  await mockBooksList(page, []); // оба мока: books.html после перехода дёрнет /api/books
  const bookPage = new BookPage(page);
  await bookPage.goto(1);

  await bookPage.backLink.click();

  await expect(page).toHaveURL(/\/books\.html$/);
});
