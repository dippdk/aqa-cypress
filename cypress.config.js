const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://example.cypress.io",

    setupNodeEvents(on, config) {
      // node events
    },
  },
});

const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://guest:welcome2qauto@qauto.forstudy.space',
    setupNodeEvents(on, config) {
      return config;
    },
  },
});