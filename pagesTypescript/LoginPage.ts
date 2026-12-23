import { expect, Locator, Page } from "@playwright/test"
export class LoginPage {
    page:Page
    username:Locator
    password:Locator
    loginbtn:Locator
    // message:string
    // message2:string
    // message3:string 

    constructor(page:Page) {
        this.username = page.locator("#user-name")
        this.password = page.locator("#password")
        this.loginbtn = page.locator("#login-button")
        this.page = page
        // this.message= ""
        // this.message2= ""
        // this.message3= ""

    }

    async navigatePage() {
        await this.page.goto("https://saucedemo.com/")

    }
    async validatewrongpassowrd(username:string,inavlidpswd:string) {

        await this.username.fill(username)
        await this.password.fill(inavlidpswd)
        await this.loginbtn.click()
        const message:string = (await this.page.locator(".error-message-container.error").textContent() ??"")
        console.log("Error message: " + message)
        await expect(this.page.locator(".error-message-container.error")).toHaveText(message)// check error message is coming or not
        await expect(this.page.locator(".error-message-container.error")).toBeVisible()
    }

    async emptyusername(password:string) {

        // login feature for empty username
        await this.username.fill("")
        await this.password.fill(password)
        await this.loginbtn.click()
        const message2:string = (await this.page.locator(".error-message-container.error").textContent() ??"")
        console.log("Error message: " + message2)
        await expect(this.page.locator(".error-message-container.error")).toHaveText(message2)// check error message is coming or not
        await expect(this.page.locator(".error-message-container.error")).toBeVisible()
    }

    async emptypassword(username:string) {
        // login feature for empty pasword
        await this.username.fill(username)
        await this.password.fill("")
        await this.loginbtn.click()
        const message3:string= (await this.page.locator(".error-message-container.error").textContent() ??"")
        console.log("Error message: " + message3)
        await expect(this.page.locator(".error-message-container.error")).toHaveText(message3)// check error message is coming or not
        await expect(this.page.locator(".error-message-container.error")).toBeVisible()

    }

    async validcredntails(username:string,password:string) {
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginbtn.click()
    }
}