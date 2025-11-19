class InventoryPage {
    elements = {
        title: () => cy.get('.title'),
        backpackAddBtn: () => cy.get('[data-test="add-to-cart-sauce-labs-backpack"]'),
        cartIcon: () => cy.get('.shopping_cart_link')
    }

    getTitle() {
        return this.elements.title();
    }
}

module.exports = new InventoryPage();
