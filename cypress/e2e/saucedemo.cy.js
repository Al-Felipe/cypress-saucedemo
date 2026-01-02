describe("Sauce demo - Smoke tests", () => {
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com/");
  });

  it("nao permite acesso a página protegida sem login", () => {
    cy.visit("https://www.saucedemo.com/inventory.html", {
      failOnStatusCode: false,
    });
    cy.location("pathname").should("eq", "/");

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "You can only access");
    cy.get("#login_button_container").should("be.visible");
  });

  it("lista de produtos carrega corretamente após login", () => {
    cy.login();
    cy.get('[data-test="inventory-item"]').should("have.length", 6);

    cy.get('[data-test="inventory-item"]').each(($item) => {
      cy.wrap($item)
        .find('[data-test="inventory-item-name"]')
        .should("be.visible")
        .and("not.be.empty");

      cy.wrap($item)
        .find('[data-test="inventory-item-price"]')
        .should("be.visible")
        .and("not.be.empty");

      cy.wrap($item).find("button").should("be.visible").and("not.be.empty");
    });
  });

  it("deve conseguir adicionar 2 produtos diferentes no carrinho e carrinho ser atualizado com quantidade adicionada", () => {
    cy.login();
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    cy.get('[data-test="shopping-cart-badge"]')
      .should("be.visible")
      .and("contain.text", 2);
    cy.get('[data-test="shopping-cart-link"]').click();

    cy.location("pathname").should("eq", "/cart.html");

    cy.get('[data-test="continue-shopping"]').click();
    cy.location("pathname").should("eq", "/inventory.html");

    cy.get('[data-test="shopping-cart-badge"]')
      .should("be.visible")
      .and("contain.text", 2);
  });

  it("remove um produto do carrinho e atualiza quantidade", () => {
    cy.login();

    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();

    cy.get('[data-test="remove-sauce-labs-bike-light"]').click();
    cy.get('[data-test="cart-list"]').should("have.length", 1);

    cy.get('[data-test="shopping-cart-badge"]')
      .should("be.visible")
      .and("contain.text", 1);
  });
});
