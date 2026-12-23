import { expect, Locator,Page } from "@playwright/test"
export class Checkout {
    page:Page
    checkoutbtn:Locator
    firstname:Locator
    lastname:Locator
    zip:Locator
    continuebtn:Locator
    finishbtn:Locator
    // confmessage:string


    constructor(page:Page) {
        this.checkoutbtn = page.locator("#checkout")
        this.firstname = page.locator("#first-name")
        this.lastname = page.locator("#last-name")
        this.zip = page.locator("#postal-code")
        this.continuebtn = page.locator("#continue")
        this.finishbtn = page.locator("#finish")
        // this.confmessage=""
        this.page = page
    }

      async checkout(firstname2:string,lastname2:string,zipcode2:string) {
        await this.checkoutbtn.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
        await this.firstname.fill(firstname2)
        await this.lastname.fill(lastname2)
        await this.zip.fill(zipcode2)
        await this.continuebtn.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
        await this.finishbtn.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
        let confmessage = await this.page.locator(".complete-header").textContent()
        console.log("order confirm text is: " + confmessage)
        await expect(confmessage).toContain("Thank you")
    }

    
}
