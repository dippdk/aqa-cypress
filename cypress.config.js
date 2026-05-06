const { defineConfig } = require('cypress');

const environments = {
  qauto: {
    baseUrl: 'https://guest:welcome2qauto@qauto.forstudy.space'
  },
  qauto2: {
    baseUrl: 'https://guest:welcome2qauto@qauto2.forstudy.space'
  }
};

module.exports = defineConfig({
  reporter: 'mochawesome',

  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: true,
    json: true
  },

  e2e: {
    defaultCommandTimeout: 6000,

    setupNodeEvents(on, config) {
      const envName = config.env.environment || 'qauto';
      const selectedEnv = environments[envName];

      if (!selectedEnv) {
        throw new Error(`Environment "${envName}" not found`);
      }

      config.baseUrl = selectedEnv.baseUrl;

      return config;
    }
  }
});