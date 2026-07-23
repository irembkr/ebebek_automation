const BasePage = require("./BasePage");
const { expect } = require("@playwright/test");

class CartPage extends BasePage {

    constructor(page) {
        super(page);

        this.searchBox = page.locator("#txtSearchBox");

        this.addToCartButtons = page.locator("#addToCartBtn");

        this.closePopup = page.getByRole("button", { name: "Close" });

        this.goToCart = page.getByRole("link", { name: "Sepete Git" });

        this.cartItemPrices = page.locator("#txtPrice");

        this.plusButton = page.locator("span.plus-btn img[alt='plus']").first();
        
        this.removeButtons = page.locator(".remove-item");

        this.deleteButton = page.getByRole("button", { name: "Sil" });

        this.subtotalSection = page.locator("#txtTotal").first();    }

    parsePrice(text) {

        return Number(
            text
                .replace("TL", "")
                .replace(/\./g, "")
                .replace(",", ".")
                .trim()
        );
    }

    async searchProduct(keyword) {

        await this.searchBox.fill(keyword);
        await this.searchBox.press("Enter");

    }

    async addFirstProduct() {
        await this.addToCartButtons.first().click();
        if (await this.closePopup.isVisible().catch(() => false)) {
            await this.closePopup.click();
        }
    }

    async addSecondProduct() {

        await this.addToCartButtons.nth(1).click();

    }

    async openCart() {

    await expect(this.goToCart).toBeVisible();

    await this.goToCart.click();

    await this.page.waitForURL(/cart|sepet/i);

}

    async increaseQuantity() {

    await this.plusButton.click({ force: true });

}

   async removeSecondProduct() {
        // NOTE: after increaseQuantity() bumps the first product to qty 2,
        // that product's UI switches from the "remove" (bin) icon to the
        // "minus" icon. So only ONE ".remove-item" remains in the DOM at
        // this point - the second product's - hence .first(), not .nth(1).
        await expect(this.removeButtons.first()).toBeVisible();
        await this.removeButtons.first().click();
        await expect(this.deleteButton).toBeVisible();
        await this.deleteButton.click();
    }

    async verifySubtotal() {

   const subtotalText = await this.subtotalSection.textContent();

const actualSubtotal = this.parsePrice(subtotalText);
    }

}

module.exports = CartPage;