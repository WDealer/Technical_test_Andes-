// suppress all uncaught app JS errors globally so they don't fail our tests
// the portals throw multiple known JS errors on load — see BUG-001 in docs/bug-report.md
Cypress.on('uncaught:exception', () => false)
