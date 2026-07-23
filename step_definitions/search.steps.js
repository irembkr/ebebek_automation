const { Given, When, Then } = require("@cucumber/cucumber");

const SearchPage = require("../pages/SearchPage");

let searchPage;

Given("user is on homepage", async function () {

    searchPage = new SearchPage(this.page);

    await searchPage.navigate(process.env.BASE_URL);

});

When("user searches for {string}", async function (keyword) {

    searchPage = new SearchPage(this.page);

    await searchPage.search(keyword);

});

Then("search results should contain {string}", async function (keyword) {

    await searchPage.verifyResults(keyword);

});

Then("search results should not contain {string}", async function (keyword) {

    await searchPage.verifyNoResults(keyword);

});