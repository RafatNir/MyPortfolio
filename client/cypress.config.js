const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: true,
  videosFolder: "cypress/videos",
  screenshotsFolder: "cypress/screenshots",
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL || "http://localhost:3002",
    supportFile: false,
    setupNodeEvents() {},
  },
});