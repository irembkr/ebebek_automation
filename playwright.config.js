const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({

    use: {

        headless: false,

        viewport: {

            width: 1920,
            height: 1080

        },

        screenshot: "only-on-failure",

        video: "retain-on-failure",

        trace: "retain-on-failure"

    },

    workers: 2

});