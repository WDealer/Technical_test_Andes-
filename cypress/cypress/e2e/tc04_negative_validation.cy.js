// negative validation test — empty form submission on the calculator page
// testIsolation: false keeps browser state so each step continues from the previous one
describe('TC-04 | Negative — Invalid Form Input', { testIsolation: false }, () => {

  // direct URL for the calculator page
  const CALCULAR_APORTES_URL = 'https://corporativo.compensar.com/afiliaciones/calculadora-aportes'

  it('step 1 - visit the calculator and confirm no errors are visible on load', () => {
    cy.visit(CALCULAR_APORTES_URL)
    // verify the modal is not open
    cy.get('#myModal').should('not.be.visible')
    // verify the error state has not been applied to the form yet
    cy.get('#WebPartWPQ3 > div.ms-rtestate-field.error').should('not.exist')
  })

  it('step 2 - click the calculate button with all fields empty', () => {
    // click calculate with no inputs filled
    cy.get('#btn_calcular').click()
  })

  it('step 3 - verify the error modal appears after submitting an empty form', () => {
    // verify the modal is now visible
    cy.get('#myModal').should('be.visible')
  })

  // BUG-002 — see docs/bug-report.md
  it('step 4 - verify the required fields error message text (BUG-002: whitespace in span text)', () => {
    cy.get('#requiredMsg > span').should('have.text', 'Señor usuario, recuerde que para realizar la simulación de sus aportes debe llenar todos los campos del formulario')
  })

  it('step 5 - verify the first field shows the required field error message', () => {
    // verify the first inline error is visible with the correct message
    cy.get('#WebPartWPQ3 > div.ms-rtestate-field.error > div > div.col-md-8.error > div:nth-child(1) > div')
      .should('be.visible')
      .and('have.text', 'Recuerde que este campo es obligatorio')
  })

  it('step 6 - verify the second field shows the required field error message', () => {
    // verify the second inline error is visible with the correct message
    cy.get('#WebPartWPQ3 > div.ms-rtestate-field.error > div > div.col-md-8.error > div:nth-child(2) > div')
      .should('be.visible')
      .and('have.text', 'Recuerde que este campo es obligatorio')
  })

  it('step 7 - verify the third field shows the required field error message', () => {
    // verify the third inline error is visible with the correct message
    cy.get('#WebPartWPQ3 > div.ms-rtestate-field.error > div > div.col-md-8.error > div:nth-child(3) > div')
      .should('be.visible')
      .and('have.text', 'Recuerde que este campo es obligatorio')
  })

})
