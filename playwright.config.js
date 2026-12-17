const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://localhost:8080',
  },
  webServer: {
    command: 'node bookshelf/server.js',
    url: 'http://localhost:8080/books.html',
    reuseExistingServer: true,
    timeout: 30_000,
  },
});
