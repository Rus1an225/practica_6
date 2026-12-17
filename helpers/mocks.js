// GET **/api/books → 200 + массив
async function mockBooksList(page, books) {
  await page.route('**/api/books', (route) =>
    route.fulfill({ status: 200, json: books })
  );
}

// GET **/api/books → <status> + { error: '...' }
async function mockBooksListError(page, status) {
  await page.route('**/api/books', (route) =>
    route.fulfill({ status, json: { error: 'Server error' } })
  );
}

// GET **/api/books/* → 200 + книга (для book.html?id=X)
async function mockBook(page, book) {
  await page.route('**/api/books/*', (route) =>
    route.fulfill({ status: 200, json: book })
  );
}

// POST **/api/books → 201 + книга
async function mockCreateBookSuccess(page, book) {
  await page.route('**/api/books', (route) =>
    route.fulfill({ status: 201, json: book })
  );
}

module.exports = { mockBooksList, mockBooksListError, mockBook, mockCreateBookSuccess };
