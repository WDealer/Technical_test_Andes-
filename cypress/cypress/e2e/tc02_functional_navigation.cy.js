// functional test — verifies user type selection and navigation
// portals throw a known JS error on load, see BUG-001 in docs/bug-report.md
describe('TC-02 | Functional Test — User Type Navigation', () => {

  // page URLs used across the tests
  const MAIN_URL = 'https://www.miplanilla.com/PublicoEmpresas/'
  const EMPRESAS_URL = 'https://empresas.miplanilla.com/PublicoEmpresas/Publico/IndexEmpresas'
  const INDEPENDIENTES_URL = 'https://independientes2.miplanilla.com/PublicoIndependientes/Publico/IndexIndependientes'

  it('check both user type buttons are visible on the main page', () => {
    cy.visit(MAIN_URL)
    // scoped to #profile to avoid matching duplicate links on the page
    cy.get(`#profile a[href="${EMPRESAS_URL}"]`).should('be.visible')
    cy.get(`#profile a[href="${INDEPENDIENTES_URL}"]`).should('be.visible')
  })

  it('check the empresas button navigates to the correct URL when clicked', () => {
    cy.visit(MAIN_URL)
    // remove target="_blank" so the link opens in the same tab
    cy.get(`#profile a[href="${EMPRESAS_URL}"]`).invoke('removeAttr', 'target').click()
    // verify we landed on the empresas portal
    cy.url().should('include', 'IndexEmpresas')
  })

  it('check the independientes button navigates to the correct URL when clicked', () => {
    cy.visit(MAIN_URL)
    // remove target="_blank" so the link opens in the same tab
    cy.get(`#profile a[href="${INDEPENDIENTES_URL}"]`).invoke('removeAttr', 'target').click()
    // verify we landed on the independientes portal
    cy.url().should('include', 'IndexIndependientes')
  })

})
