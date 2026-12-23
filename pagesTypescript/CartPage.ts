import { expect, Locator, Page } from "@playwright/test"
export class CartPage {
    page:Page
    cartlink:Locator
    cartproduct:string
    

    constructor(page:Page) {

        this.cartlink = page.locator(".shopping_cart_link")
        this.cartproduct=""
        this.page = page
        

    }

    async cartpage(myproduct:string) {
        await this.cartlink.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
        let cartproduct = await this.page.locator(".inventory_item_name").allTextContents()
        console.log("added item is " + this.cartproduct)
        await expect(cartproduct).toContain(myproduct)
    }




}