const { defineConfig } = require('cypress');

module.exports = defineConfig({
  allowCypressEnv: false,
  e2e: {
    baseUrl: 'https://qauto.forstudy.space',
    viewportWidth: 1920,
    viewportHeight: 1080,
    defaultCommandTimeout: 10000,
    video: false,
    retries: {
      runMode: 1,
      openMode: 0,
    },
    expose: {
      basicAuthUser: 'guest',
      basicAuthPassword: 'welcome2qauto',
    },
  },
});
