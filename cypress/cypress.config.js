const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.miplanilla.com/PublicoEmpresas/',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    // Required to navigate between subdomains (empresas, independientes) without Chrome terminating the renderer
    chromeWebSecurity: false,
    setupNodeEvents(on, config) {},
  },
})
