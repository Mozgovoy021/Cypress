const { createConfig } = require('./cypress/config.helpers');

// USER_EMAIL / USER_PASSWORD are loaded from the git-ignored cypress.env.qauto.json
module.exports = createConfig({
  baseUrl: 'https://qauto.forstudy.space',
  envFile: 'cypress.env.qauto.json',
});
