const fs = require('fs');
const path = require('path');
const { defineConfig } = require('cypress');
const baseConfig = require('../cypress.config');

// Reads a git-ignored JSON file with user credentials, e.g. cypress.env.qauto.json
const readLocalEnv = (fileName) => {
  const filePath = path.resolve(__dirname, '..', fileName);
  return fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf8')) : {};
};

const createConfig = ({ baseUrl, envFile }) =>
  defineConfig({
    ...baseConfig,
    e2e: { ...baseConfig.e2e, baseUrl },
    env: { ...baseConfig.env, ...readLocalEnv(envFile) },
  });

module.exports = { createConfig };
