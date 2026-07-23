module.exports = {
    default: {

        require: [

            "./step_definitions/**/*.js",

            "./support/**/*.js"

        ],

        paths: [

            "./features/**/*.feature"

        ],

        parallel: 2,

        format: [

            "progress",

            "allure-cucumberjs/reporter"

        ]

    }
};