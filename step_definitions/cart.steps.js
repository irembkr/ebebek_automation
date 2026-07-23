const { When, Then } = require("@cucumber/cucumber");
const CartPage = require("../pages/CartPage");

let cartPage;

When("user searches cart product {string}", async function (keyword) {

    cartPage = new CartPage(this.page);

    await cartPage.searchProduct(keyword);

});

When("user adds first product", async function () {

    await cartPage.addFirstProduct();

});

When("user adds second product", async function () {

    await cartPage.addSecondProduct();

});

When("user opens cart", async function () {

    await cartPage.openCart();

});

When("user increases quantity", async function () {

    await cartPage.increaseQuantity();

});

When("user removes second product", async function () {

    await cartPage.removeSecondProduct();

});

Then("subtotal should be calculated correctly", async function () {

    await cartPage.verifySubtotal();

});