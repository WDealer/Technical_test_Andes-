// usability test — progressive disclosure, input sanitization, and mobile layout
// testIsolation: false keeps browser state so the state-dependent steps chain together
describe('TC-05 | Usability — Visual and Interaction Checks', { testIsolation: false }, () => {

  // direct URL for the calculator page
  const CALCULAR_APORTES_URL = 'https://corporativo.compensar.com/afiliaciones/calculadora-aportes'

  // Step 1 — visit the page and verify ARL is hidden on fresh load
  it('step 1 - verify the ARL dropdown is hidden on fresh page load', () => {
    cy.viewport(1280, 720)
    cy.visit(CALCULAR_APORTES_URL)
    // ARL is in the DOM but hidden until both dropdowns are selected
    cy.get('#ARL').should('not.be.visible')
  })

  // Step 2 — select the first dropdown and confirm ARL is still hidden
  it('step 2 - verify the ARL dropdown remains hidden after only the first dropdown is selected', () => {
    // select the first dropdown
    cy.get('#tipoAportante').select('Empleador')
    // ARL should still be hidden — both dropdowns must be selected first
    cy.get('#ARL').should('not.be.visible')
  })

  // Step 3 — select the second dropdown and confirm ARL is now visible
  it('step 3 - verify the ARL dropdown appears after both dropdowns are selected', () => {
    // select the second dropdown
    cy.get('#tipoCotizantes').select('Dependiente')
    // ARL should now be visible — both dropdowns have been selected
    cy.get('#ARL').should('be.visible')
  })

  // Step 4 — type non-numeric input and verify the field resets to 0 instead of accepting it
  it('step 4 - verify the salary field rejects non-numeric input and resets to 0', () => {
    // type letters and special characters into the salary field
    cy.get('#Salario').type('abc$$$')
    // the field resets to 0 — non-numeric characters are rejected
    cy.get('#Salario').should('have.value', '0')
  })

  // Step 5 — clear the field, enter a valid salary and verify the formatting
  it('step 5 - verify the salary field formats a valid numeric input correctly', () => {
    // clear the field before typing a valid salary
    cy.get('#Salario').clear()
    // type a valid numeric salary
    cy.get('#Salario').type('3500000')
    // verify the displayed value has thousand separators
    cy.get('#Salario').should('have.value', '3.500.000')
  })

  // Step 6 — switch to mobile viewport and verify the key elements remain accessible
  it('step 6 - verify key elements are visible at mobile viewport (375px)', () => {
    cy.viewport(375, 812)
    // revisit the page fresh at mobile width
    cy.visit(CALCULAR_APORTES_URL)
    // check the first dropdown is accessible on mobile
    cy.get('#tipoAportante').should('be.visible')
    // check the calculate button is accessible on mobile
    cy.get('#btn_calcular').should('be.visible')
    // check the footer renders at mobile width
    cy.get('footer').should('be.visible')
  })

})
