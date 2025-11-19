const LoginPage = require('../../pages/LoginPage');
const InventoryPage = require('../../pages/InventoryPage');

describe('Inventory - Sauce Demo', () => {

    beforeEach(() => {
        cy.loginSauce();
    });

    it('Adicionar item ao carrinho', () => {
        cy.addBackpackToCart();
        cy.get('.shopping_cart_link').click();
        cy.get('.cart_item').should('have.length', 1);
    });

});

