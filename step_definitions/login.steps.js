require("dotenv").config();

const { Given, When, Then } = require("@cucumber/cucumber");

const LoginPage = require("../pages/LoginPage");

let loginPage;

Given("user opens ebebek homepage", async function () {

    loginPage = new LoginPage(this.page);

    await loginPage.openHomePage();

});

When("user opens login page", async function () {

    await loginPage.openLoginPage();

});

When("user selects email login", async function () {

    await loginPage.emailTab.click();
});

When("user logs in with valid credentials", async function () {

    await loginPage.login(

        process.env.PHONE,

        process.env.PASSWORD

    );

});

When("user opens address book", async function () {

    await loginPage.openAddressBook();

});

Then('user should see address details', async function () {

    await loginPage.verifyAddressDetails("SARIYER / İSTANBUL");

});


When('user enters email {string}', async function(email) {

    await loginPage.emailInput.fill(email);

});

When("user clicks continue button", async function() {

    await loginPage.continueButton.click();

});


When("user enters password {string}", async function(password) {

    await loginPage.passwordInput.fill(password);

});


When("user clicks login button", async function() {

    await loginPage.loginButton.click();

});



Then('user should see error message {string}', async function(message) {

    await loginPage.verifyLoginError(message);


});