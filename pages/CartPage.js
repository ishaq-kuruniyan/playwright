import { expect } from "@playwright/test"
export class CartPage {

    constructor(page) {

        this.cartlink = page.locator(".shopping_cart_link")
        this.page = page

    }

    async cartpage(myproduct) {
        await this.cartlink.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
        const cartproduct = await this.page.locator(".inventory_item_name").allTextContents()
        console.log("added item is " + cartproduct)
        await expect(cartproduct).toContain(myproduct)
    }




}