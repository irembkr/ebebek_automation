const BasePage = require("./BasePage");
const { expect } = require("@playwright/test");

class LogoutPage extends BasePage {

    constructor(page) {
        super(page);

        this.accountMenu = page.getByText("Hesabım Siparişlerim Sipariş");

        this.logoutButton = page.getByRole("link", {
            name: "Çıkış Yap"
        });

        this.guestMenu = page.getByText("Hesabım Giriş Yap / Hesap Olu");

        this.loginLink = page.getByRole("link", {
            name: "Giriş Yap / Hesap Oluştur"
        });
    }

    async logout() {

        await this.accountMenu.click();

        await this.logoutButton.waitFor();

        await this.logoutButton.click();

    }

    async verifyUserLoggedOut() {

        await this.guestMenu.click();

        await expect(this.loginLink).toBeVisible();

    }

}

module.exports = LogoutPage;