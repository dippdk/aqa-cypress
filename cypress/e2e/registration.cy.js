/// <reference types="cypress" />

describe('Registration form validation', () => {
  const uniqueEmail = `diana${Date.now()}@test.com`;

  beforeEach(() => {
    cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/');
    cy.contains('button', 'Sign up').click();
  });

  it('Should display registration modal', () => {
    cy.get('app-signup-modal').should('be.visible');
    cy.contains('h4', 'Registration').should('be.visible');
  });

  it('Should show required errors for empty fields', () => {
    cy.get('#signupName').focus().blur();
    cy.contains('Name required').should('be.visible');

    cy.get('#signupLastName').focus().blur();
    cy.contains('Last name required').should('be.visible');

    cy.get('#signupEmail').focus().blur();
    cy.contains('Email required').should('be.visible');

    cy.get('#signupPassword').focus().blur();
    cy.contains('Password required').should('be.visible');

    cy.get('#signupRepeatPassword').focus().blur();
    cy.contains('Re-enter password required').should('be.visible');
  });

  it('Should show validation errors for invalid data', () => {
    cy.get('#signupName').type('1').blur();
    cy.contains('Name is invalid').should('be.visible');

    cy.get('#signupLastName').type('1').blur();
    cy.contains('Last name is invalid').should('be.visible');

    cy.get('#signupEmail').type('wrongemail').blur();
    cy.contains('Email is incorrect').should('be.visible');

    cy.get('#signupPassword').type('qwerty').blur();
    cy.contains('Password has to be from 8 to 15 characters long').should('be.visible');
  });

  it('Should show error when passwords do not match', () => {
    cy.get('#signupPassword').type('Password1');
    cy.get('#signupRepeatPassword').type('Password2').blur();

    cy.contains('Passwords do not match').should('be.visible');
  });

  it('Register button should be disabled when form is invalid', () => {
    cy.contains('button', 'Register').should('be.disabled');
  });

  it('Register button should be enabled when form data is valid', () => {
    cy.get('#signupName').type('Diana');
    cy.get('#signupLastName').type('Test');
    cy.get('#signupEmail').type(uniqueEmail);
    cy.get('#signupPassword').type('Password1', { sensitive: true });
    cy.get('#signupRepeatPassword').type('Password1', { sensitive: true });

    cy.contains('button', 'Register').should('not.be.disabled');
  });
});


describe('Auth flow (registration + login)', () => {
  const email = `diana${Date.now()}@test.com`;
  const password = 'Password1';

  before(() => {
    cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/');
    cy.contains('button', 'Sign up').click();

    cy.get('#signupName').type('Diana');
    cy.get('#signupLastName').type('Test');
    cy.get('#signupEmail').type(email);
    cy.get('#signupPassword').type(password, { sensitive: true });
    cy.get('#signupRepeatPassword').type(password, { sensitive: true });

    cy.contains('button', 'Register')
      .should('not.be.disabled')
      .click();

    cy.contains('Garage').should('be.visible');

    // логаут перед тестом логіну
    cy.contains('Log out').click();
  });

  it('Should login after registration', () => {
    cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/');
    cy.login(email, password);

    cy.contains('Garage').should('be.visible');
  });
});