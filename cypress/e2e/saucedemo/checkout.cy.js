const InventoryPage = require('../../pages/InventoryPage');

describe('Checkout - Sauce Demo', () => {

    beforeEach(() => {
        // Login usando fixture + comando customizado
        cy.fixture('users').then((users) => {
            cy.loginSauce(users.standard_user.username, users.standard_user.password);
        });

        // Adicionar item ao carrinho usando comando customizado
        cy.addBackpackToCart();

        // Ir para o carrinho
        cy.get('.shopping_cart_link').click();
    });

    it('Finalizar compra', () => {
        // Clicar em checkout
        cy.get('[data-test="checkout"]').click();

        // Preencher informações do checkout
        cy.get('[data-test="firstName"]').type('Gabriel');
        cy.get('[data-test="lastName"]').type('Alexandria');
        cy.get('[data-test="postalCode"]').type('40000-000');
        cy.get('[data-test="continue"]').click();

        // Confirmar pedido
        cy.get('[data-test="finish"]').click();

        // Validar finalização com boas práticas
        cy.get('.complete-header', { timeout: 10000 })
          .should('be.visible')
          .and('contain.text', 'Thank you for your order!');
    });

});
