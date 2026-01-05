describe("Sauce demo - Smoke tests", () => {
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com/");
  });

  it("nao permite login com senha incorreta", () => {
    cy.getByDataTest("username").type("standard_user");
    cy.getByDataTest("password").type("123456");
    cy.getByDataTest("login-button").click();

    cy.getByDataTest("error")
      .should("be.visible")
      .and("contains.text", "Username and password do not match");
  });

  it("nao permite acesso a página protegida sem login", () => {
    cy.visit("https://www.saucedemo.com/inventory.html", {
      failOnStatusCode: false,
    });
    cy.location("pathname").should("eq", "/");

    cy.getByDataTest("error")
      .should("be.visible")
      .and("contain.text", "You can only access");
    cy.get("#login_button_container").should("be.visible");
  });

  it("lista de produtos carrega corretamente após login", () => {
    cy.login();
    cy.getByDataTest("inventory-item").should("have.length", 6);

    cy.getByDataTest("inventory-item").each(($item) => {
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

  it("adicionar 2 produtos diferentes no carrinho e carrinho ser atualizado com quantidade adicionada", () => {
    cy.login();
    cy.getByDataTest("add-to-cart-sauce-labs-bolt-t-shirt").click();
    cy.getByDataTest("add-to-cart-sauce-labs-bike-light").click();

    cy.getByDataTest("shopping-cart-badge")
      .should("be.visible")
      .and("contain.text", 2);
    cy.getByDataTest("shopping-cart-link").click();

    cy.location("pathname").should("eq", "/cart.html");

    cy.getByDataTest("continue-shopping").click();
    cy.location("pathname").should("eq", "/inventory.html");

    cy.getByDataTest("shopping-cart-badge")
      .should("be.visible")
      .and("contain.text", 2);
  });

  it("deve finalizar compra de jaqueta exibindo mensagem de confirmação", () => {
    cy.login();
    cy.getByDataTest("add-to-cart-sauce-labs-fleece-jacket").click();
    cy.getByDataTest("shopping-cart-link").click();
    cy.getByDataTest("checkout").click();

    cy.getByDataTest("firstName").type("John");
    cy.getByDataTest("lastName").type("Doe");
    cy.getByDataTest("postalCode").type("321");
    cy.getByDataTest("continue").click();

    cy.getByDataTest("finish").click();

    cy.getByDataTest("pony-express").should("be.visible");
    cy.getByDataTest("complete-header")
      .should("be.visible")
      .and("contains.text", "Thank you for your order!");
  });

  it("remove um produto do carrinho e atualiza quantidade", () => {
    cy.login();

    cy.getByDataTest("add-to-cart-sauce-labs-bolt-t-shirt").click();
    cy.getByDataTest("add-to-cart-sauce-labs-bike-light").click();
    cy.getByDataTest("shopping-cart-link").click();

    cy.getByDataTest("remove-sauce-labs-bike-light").click();
    cy.getByDataTest("cart-list").should("have.length", 1);

    cy.getByDataTest("shopping-cart-badge")
      .should("be.visible")
      .and("contain.text", 1);
  });
});
