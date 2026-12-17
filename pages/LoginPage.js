class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.getByTestId('email-input');
    this.password = page.getByTestId('password-input');
    this.error = page.getByTestId('error');
    this.loginBtn = page.getByTestId('login-btn');
  }

  async goto() {
    await this.page.goto('/login.html');
  }

  async fill({ email, password } = {}) {
    if (email !== undefined) await this.email.fill(email);
    if (password !== undefined) await this.password.fill(password);
  }

  async submitForm() {
    await this.loginBtn.click();
  }
}

module.exports = { LoginPage };
