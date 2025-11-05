const { defineConfig } = require("cypress");
require("dotenv").config(); // 👈 Load .env variables

const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const esbuildModule = require("@badeball/cypress-cucumber-preprocessor/esbuild");
const createEsbuildPlugin = esbuildModule.createEsbuildPlugin || esbuildModule.default || esbuildModule;

module.exports = defineConfig({
  e2e: {
    specPattern: "**/*.feature",
    supportFile: "cypress/support/e2e.js",
    watchForFileChanges: false,
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);

      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      // 👇 Pass .env values into Cypress environment
      config.env = {
        ...config.env,
        BASE_URL: process.env.BASE_URL,
        USER_NAME: process.env.USER_NAME,
        PASSWORD: process.env.PASSWORD,
      };

      return config;
    },
  },
});
