const BasePage = require("./BasePage");
const { expect } = require("@playwright/test");

class CartStatePage extends BasePage {
    constructor(page) {
        super(page);

        this.searchBox = page.locator("#txtSearchBox");
        this.addToCartButton = page.locator("#addToCartBtn").first();
        this.firstResultTitle = page.locator(".product-item__brand").first();

        this.goToCartButton = page.getByRole("link", { name: "Sepete Git" });
        this.checkoutButton = page.getByRole("button", { name: "Alışverişi tamamla" });
        this.phoneInput = page.locator("#txtPhoneNumberMobile");
        this.continueButton = page.getByRole("button", { name: "Giriş Yap / Hesap Oluştur" });
        this.passwordInput = page.locator("#txtPassword");
        this.loginButton = page.locator("#btnSubmitPassword");
    }

    async addProductAsGuest() {
        await this.searchBox.fill("emzik");
        await this.searchBox.press("Enter");

        await expect(this.firstResultTitle).toBeVisible();
        this.addedProductName = (await this.firstResultTitle.textContent()).trim();

        await this.addToCartButton.click();
        await this.goToCartButton.waitFor({ state: "visible" });
        await this.goToCartButton.click();
    }

    async login(phone, password) {
        await this.checkoutButton.waitFor();
        await this.checkoutButton.click();
        await this.phoneInput.fill(phone);
        await this.continueButton.click();
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async verifyCartIsPreserved() {
        if (!this.addedProductName) {
            throw new Error("No product name was captured in addProductAsGuest() - cannot verify cart state.");
        }
        const cartProduct = this.page.getByText(this.addedProductName, { exact: false });
        await expect(cartProduct).toBeVisible();
    }
}

module.exports = CartStatePage;