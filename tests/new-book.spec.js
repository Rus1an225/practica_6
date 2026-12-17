const { test, expect } = require('@playwright/test');
const { NewBookPage } = require('../pages/NewBookPage');
const { mockCreateBookSuccess, mockBooksList } = require('../helpers/mocks');

// Тест 1. «Успешное создание → редирект на /books.html»
test('Успешное создание: редирект на список', async ({ page }) => {
  await mockCreateBookSuccess(page, { id: 3, title: 'DDD', author: 'Eric Evans', year: 2003 });
  await mockBooksList(page, []); // для страницы, куда редиректит
  const newBookPage = new NewBookPage(page);
  await newBookPage.goto();

  await newBookPage.fill({ title: 'DDD', author: 'Eric Evans', year: 2003 });
  await newBookPage.submitForm();

  await expect(page).toHaveURL(/\/books\.html$/);
});

// Тест 2. «POST уходит с правильным телом, year — число»
test('POST уходит с корректным телом запроса', async ({ page }) => {
  await mockCreateBookSuccess(page, { id: 3, title: 'DDD', author: 'Eric Evans', year: 2003 });
  const newBookPage = new NewBookPage(page);
  await newBookPage.goto();

  await newBookPage.fill({ title: 'DDD', author: 'Eric Evans', year: 2003 });

  // ловим запрос ДО клика — иначе он улетит раньше, чем мы начнём ждать
  const requestPromise = page.waitForRequest(
    (req) => req.method() === 'POST' && req.url().includes('/api/books')
  );
  await newBookPage.submitForm();
  const request = await requestPromise;

  expect(request.postDataJSON()).toEqual({
    title: 'DDD',
    author: 'Eric Evans',
    year: 2003, // именно число, не строка '2003'
  });
});
