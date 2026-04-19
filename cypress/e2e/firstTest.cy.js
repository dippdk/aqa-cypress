describe('My first Cypress test', () => {
  it('opens example page and type email input', () => {
    cy.visit('/')

    cy.contains('type').click()

    cy.url().should('include', '/commands/actions')

    cy.get('.action-email')
      .type('test@email.com')
      .should('have.value', 'test@email.com')
  })
})