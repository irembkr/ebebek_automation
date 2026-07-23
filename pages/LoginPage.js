const BasePage = require("./BasePage");
const { expect } = require("@playwright/test");

class LoginPage extends BasePage {
    constructor(page) {
        super(page);

        this.guestAccountMenu = this.page.getByText('Hesabım Giriş Yap / Hesap Olu');
        this.loginLink = page.getByRole('link', { name: 'Giriş Yap / Hesap Oluştur' });
        this.emailInput = page.getByRole('textbox', { name: 'E-posta adresiniz' });
        this.phoneInput = page.getByRole('textbox', { name: '+90 (___) ___ __ __' });
        this.emailTab = page.getByText('E-postaE-posta');

        this.continueButton = page.getByRole('button', { name: 'Giriş Yap / Hesap Oluştur' });

        this.passwordInput = page.getByRole('textbox', { name: 'Şifre' });
        this.loginButton = page.getByRole('button', { name: 'Giriş Yap' });

        this.myAccountMenu = page.getByText('Hesabım Siparişlerim Sipariş');
        this.menuBox = page.locator(".wrapper");
        this.addressBook = page.getByRole('link', { name: 'Kayıtlı Adreslerim' });
        this.addressBox = this.page.locator('eb-address-item').first();
    }

    async openHomePage() {
    await this.navigate(process.env.BASE_URL);
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.guestAccountMenu).toBeVisible({ timeout: 10000 });
}


    async openLoginPage() {
    await expect(this.guestAccountMenu).toBeVisible({ timeout: 10000 });
    try {
        await this.guestAccountMenu.click();
    } catch {
        // Eğer popup engellediyse kapatıp tekrar dene
        await this.page.keyboard.press("Escape").catch(() => {});
        await this.guestAccountMenu.click();
    }
    await expect(this.loginLink).toBeVisible({ timeout: 10000 });
    await this.loginLink.click();
}


    async login(phone, password) {
        await this.phoneInput.fill(phone);
        await this.continueButton.click();
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async loginWithEmail(email, password) {
        await this.emailInput.fill(email);
        await this.continueButton.click();
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async openAddressBook() {
        await this.myAccountMenu.click();
        await expect(this.menuBox).toBeVisible();
        await expect(this.addressBook).toBeVisible();
        await this.addressBook.click();
    }

    async verifyAddressDetails(address) {
        await expect(this.addressBox).toBeVisible();
        await expect(this.addressBox).toContainText(address);
    }

    async verifyLoginError(message) {
        await expect(this.page.getByText(message)).toBeVisible();
    }
}

module.exports = LoginPage;