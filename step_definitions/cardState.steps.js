require("dotenv").config();

const { When, Then } = require("@cucumber/cucumber");
const CartStatePage = require("../pages/CartStatePage");

let cartStatePage;

When("guest adds product to cart", async function () {

    cartStatePage = new CartStatePage(this.page);

    await cartStatePage.addProductAsGuest();

});

When("user logs in from cart", async function () {

    await cartStatePage.login(
        process.env.PHONE,
        process.env.PASSWORD
    );

});

Then("cart should still contain the product", async function () {

    await cartStatePage.verifyCartIsPreserved();

});