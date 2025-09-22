describe('SauceDemo E2E Purchase Flow', () => {
  it('should complete a purchase successfully', () => {
    // Navigate to the login page
    cy.visit('https://www.saucedemo.com/');

    // Perform login with valid credentials
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Add first product to the cart
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Add second product to the cart
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Navigate to the shopping cart
    cy.get('.shopping_cart_link').click();

    // Proceed to checkout
    cy.get('[data-test="checkout"]').click();

    // Fill out the checkout form
    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click();

    // Finish the purchase
    cy.get('[data-test="finish"]').click();

    // Validate the final confirmation message
    cy.get('.complete-header').should('contain.text', 'THANK YOU FOR YOUR ORDER');
  });
});
