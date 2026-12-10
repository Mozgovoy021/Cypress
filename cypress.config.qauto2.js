const { createConfig } = require('./cypress/config.helpers');

// USER_EMAIL / USER_PASSWORD are loaded from the git-ignored cypress.env.qauto2.json
module.exports = createConfig({
  baseUrl: 'https://qauto2.forstudy.space',
  envFile: 'cypress.env.qauto2.json',
});
