const {
    Before,
    After,
    BeforeAll,
    AfterAll,
    Status,
    setDefaultTimeout
} = require("@cucumber/cucumber");
const { chromium } = require("@playwright/test");

setDefaultTimeout(30000);

let browser;

BeforeAll(async function () {
    browser = await chromium.launch({
        headless: process.env.HEADLESS === "true"
    });
});

AfterAll(async function () {
    await browser.close();
});

Before(async function () {
    this.context = await browser.newContext({
        viewport: { width: 1920, height: 1080 }
    });
    this.page = await this.context.newPage();
});

After(async function ({ result }) {
    if (result.status === Status.FAILED && this.page) {
        const screenshot = await this.page.screenshot({ fullPage: true });
        await this.attach(screenshot, "image/png");
    }

    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
});