const LoginPage = require('../../pages/LoginPage');
const InventoryPage = require('../../pages/InventoryPage');

describe('Login - Sauce Demo', () => {

    beforeEach(() => {
        cy.loginSauce(); // usando comando customizado
    });

    it('Login válido', () => {
        cy.get('.title').should('contain.text', 'Products');
    });

    it('Login inválido', () => {
        cy.loginSauce('usuarioErrado', 'senhaErrada');
        cy.get('[data-test="error"]').should('be.visible');
    });

});
