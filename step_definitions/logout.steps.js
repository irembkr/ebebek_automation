const { When, Then } = require("@cucumber/cucumber");
const LogoutPage = require("../pages/LogoutPage");

let logoutPage;

When("user logs out", async function () {

    logoutPage = new LogoutPage(this.page);

    await logoutPage.logout();

});

Then("user should be guest", async function () {

    await logoutPage.verifyUserLoggedOut();

});