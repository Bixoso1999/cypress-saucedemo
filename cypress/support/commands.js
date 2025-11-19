const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');

// Comando customizado para login
Cypress.Commands.add('loginSauce', (username = 'standard_user', password = 'secret_sauce') => {
    LoginPage.visit();
    LoginPage.login(username, password);
});

// Comando customizado para adicionar mochila ao carrinho
Cypress.Commands.add('addBackpackToCart', () => {
    InventoryPage.elements.backpackAddBtn().click();
});
