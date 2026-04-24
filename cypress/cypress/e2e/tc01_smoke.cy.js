// smoke test — verifies all pages in the flow load correctly
describe('TC-01 | Smoke Test — All Pages Load', () => {

  it('check the main page loads correctly', () => {
    cy.visit('https://www.miplanilla.com/PublicoEmpresas/')
    // check the page has a title
    cy.title().should('not.be.empty')
    // check the footer is visible
    cy.get('footer').should('be.visible')
  })

  it('check the empresas portal loads correctly', () => {
    cy.visit('https://empresas.miplanilla.com/PublicoEmpresas/Publico/IndexEmpresas')
    // check the page has a title
    cy.title().should('not.be.empty')
    // check the footer is visible
    cy.get('footer').should('be.visible')
  })

  it('check the independientes portal loads correctly', () => {
    cy.visit('https://independientes2.miplanilla.com/PublicoIndependientes/Publico/IndexIndependientes')
    // check the page has a title
    cy.title().should('not.be.empty')
    // check the footer is visible
    cy.get('footer').should('be.visible')
  })

  it('check the calculadora aportes page loads correctly', () => {
    cy.visit('https://corporativo.compensar.com/afiliaciones/calculadora-aportes')
    // check the page has a title
    cy.title().should('not.be.empty')
    // check the footer is visible
    cy.get('footer').should('be.visible')
  })

})
