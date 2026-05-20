describe("SauceDemo E-commerce Testing", () => {
  const url = "https://www.saucedemo.com/";

  it("Valid Login Test", () => {
    cy.visit(url);
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    cy.url().should("include", "inventory.html");
  });

  it("Invalid Login Test", () => {
    cy.visit(url);
    cy.get("#user-name").type("wrong_user");
    cy.get("#password").type("wrong_pass");
    cy.get("#login-button").click();

    cy.get(".error-message-container").should("be.visible");
  });

  it("Add Product to Cart", () => {
    cy.login(); // optional custom command

    cy.get(".inventory_item").first().contains("Add to cart").click();
    cy.get(".shopping_cart_badge").should("contain", "1");
  });

  it("Checkout Process", () => {
    cy.login();

    cy.get(".inventory_item").first().contains("Add to cart").click();
    cy.get(".shopping_cart_link").click();

    cy.contains("Checkout").click();

    cy.get("#first-name").type("Dawit");
    cy.get("#last-name").type("Abera");
    cy.get("#postal-code").type("1000");

    cy.contains("Continue").click();
    cy.contains("Finish").click();

    cy.contains("Thank you for your order!").should("be.visible");
  });
});
