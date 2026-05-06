/// <reference types="cypress" />

describe("Test visibility of the buttons in header and footer blocks", () => {

  beforeEach(() => {
    cy.visit("https://guest:welcome2qauto@qauto.forstudy.space/");
  });

  it("Sign up button should open registration modal", () => {
    cy.contains('button', 'Sign up').click();
    cy.get('app-signup-modal').should('be.visible');
  });

  it("Facebook icon should have correct link", () => {
    cy.get('a[href="https://www.facebook.com/Hillel.IT.School"]')
      .should('be.visible')
      .and('have.attr', 'target', '_blank');
  });

  it("Telegram icon should have correct link", () => {
    cy.get('a[href="https://t.me/ithillel_kyiv"]')
      .should('be.visible')
      .and('have.attr', 'target', '_blank');
  });

  it("Youtube icon should have correct link", () => {
    cy.get('a[href="https://www.youtube.com/user/HillelITSchool?sub_confirmation=1"]')
      .should('be.visible')
      .and('have.attr', 'target', '_blank');
  });

  it("Instagram icon should have correct link", () => {
    cy.get('a[href="https://www.instagram.com/hillel_itschool/"]')
      .should('be.visible')
      .and('have.attr', 'target', '_blank');
  });

  it("Linkedin icon should have correct link", () => {
    cy.get('a[href="https://www.linkedin.com/school/ithillel/"]')
      .should('be.visible')
      .and('have.attr', 'target', '_blank');
  });

  it("Website link should have correct link", () => {
  cy.get('a[href="https://ithillel.ua"]')
    .should('be.visible')
    .and('have.attr', 'href', 'https://ithillel.ua')
    .and('have.attr', 'target', '_blank');
  });
  
  it("Email link should have correct mailto", () => {
    cy.get('a[href="mailto:developer@ithillel.ua"]')
      .should('be.visible')
      .and('have.attr', 'href', 'mailto:developer@ithillel.ua');
  });

});
