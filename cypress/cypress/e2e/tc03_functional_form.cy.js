// functional test — full form submission flow starting from the main page
describe('TC-03 | Functional Test — Valid Form Submission Flow', { testIsolation: false }, () => {

  // page URLs used across the flow
  const MAIN_URL = 'https://www.miplanilla.com/PublicoEmpresas/'
  const INDEPENDIENTES_URL = 'https://independientes2.miplanilla.com/PublicoIndependientes/Publico/IndexIndependientes'
  const CALCULAR_APORTES_URL = 'https://corporativo.compensar.com/afiliaciones/calculadora-aportes'

  it('step 1 - navigate to the independientes portal from the main page', () => {
    cy.visit(MAIN_URL)
    // scoped to #profile, remove target to open in the same tab
    cy.get(`#profile a[href="${INDEPENDIENTES_URL}"]`).invoke('removeAttr', 'target').click()
    // verify we landed on the independientes portal
    cy.url().should('include', 'IndexIndependientes')
  })

  it('step 2 - verify the alert popup is visible on page load', () => {
    // check the popup modal is open
    cy.get('#pop-alert').should('be.visible')
  })

  it('step 3 - close the popup and verify it disappears', () => {
    // click the close button inside the modal header
    cy.get('#pop-alert > div > div > div.modal-header > button').click()
    // verify the popup is now closed
    cy.get('#pop-alert').should('not.be.visible')
  })

  it('step 4 - click the calculator button and verify navigation', () => {
    // scoped to #coverandlogin, remove target to open in the same tab
    cy.get(`#coverandlogin a[href="${CALCULAR_APORTES_URL}"]`).should('be.visible')
    cy.get(`#coverandlogin a[href="${CALCULAR_APORTES_URL}"]`).invoke('removeAttr', 'target').click()
    // verify we landed on the calculator page
    cy.url().should('include', 'calculadora-aportes')
  })

  it('step 5 - verify the tipo aportante dropdown and select Empleador', () => {
    // check the dropdown is visible
    cy.get('#tipoAportante').should('be.visible')
    // select the option by visible text
    cy.get('#tipoAportante').select('Empleador')
    // verify the correct option is selected
    cy.get('#tipoAportante').find('option:selected').should('have.text', 'Empleador')
  })

  it('step 6 - verify the tipo cotizantes dropdown and select Dependiente', () => {
    // check the dropdown is visible
    cy.get('#tipoCotizantes').should('be.visible')
    // select the option by visible text
    cy.get('#tipoCotizantes').select('Dependiente')
    // verify the correct option is selected
    cy.get('#tipoCotizantes').find('option:selected').should('have.text', 'Dependiente')
  })

  it('step 7 - verify the salary input is visible and enter a numeric value', () => {
    // check the salary field is visible
    cy.get('#Salario').should('be.visible')
    // type the salary value
    cy.get('#Salario').type('3500000')
    // verify the displayed value has thousand separators
    cy.get('#Salario').should('have.value', '3.500.000')
    // verify the raw numeric value in the hidden field
    cy.get('#SalarioFormat').should('have.value', '3500000')
  })

  it('step 8 - verify the ARL dropdown and select Clase I', () => {
    // check the dropdown is visible
    cy.get('#ARL').should('be.visible')
    // select the option by visible text
    cy.get('#ARL').select('Clase I')
    // verify the correct option is selected
    cy.get('#ARL').find('option:selected').should('have.text', 'Clase I')
  })

  it('step 9 - click calculate and verify the result modal appears', () => {
    // verify the modal is closed before clicking
    cy.get('#myModal').should('not.be.visible')
    // click the calculate button
    cy.get('#btn_calcular').click()
    // verify the result modal appears
    cy.get('#myModal').should('be.visible')
  })

})
