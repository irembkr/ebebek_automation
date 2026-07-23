const BasePage = require("./BasePage");
const { expect } = require("@playwright/test");

class SearchPage extends BasePage {

    constructor(page) {

        super(page);

        this.searchBox = page.locator("#txtSearchBox");
        this.productNames = page.locator(".product-item__brand");

    }

    async search(keyword) {

    await this.searchBox.fill(keyword);

    await this.searchBox.press("Enter");

    await this.page.waitForLoadState("networkidle");


}

    async verifyResults(keyword) {

        await expect(this.productNames.first()).toBeVisible();

        const texts = await this.productNames.allTextContents();


        expect(
            texts.join(" ").toLowerCase()
        ).toContain(keyword.toLowerCase());

    }

    async verifyNoResults(keyword) {

        await expect(this.productNames.first()).toBeVisible();

        const texts = await this.productNames.allTextContents();

        expect(
            texts.join(" ").toLowerCase()
        ).not.toContain(keyword.toLowerCase());

    }

}

module.exports = SearchPage;