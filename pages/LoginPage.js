import { expect } from "@playwright/test"
export class LoginPage {
    constructor(page) {
        this.username = page.locator("#user-name")
        this.password = page.locator("#password")
        this.loginbtn = page.locator("#login-button")
        this.page = page

    }

    async navigatePage() {
        await this.page.goto("https://saucedemo.com/")

    }
    async validatewrongpassowrd(username,inavlidpswd) {

        await this.username.fill(username)
        await this.password.fill(inavlidpswd)
        await this.loginbtn.click()
        const message = await this.page.locator(".error-message-container.error").textContent()
        console.log("Error message: " + message)
        await expect(this.page.locator(".error-message-container.error")).toHaveText(message)// check error message is coming or not
        await expect(this.page.locator(".error-message-container.error")).toBeVisible(message)
    }

    async emptyusername(password) {

        // login feature for empty username
        await this.username.fill("")
        await this.password.fill(password)
        await this.loginbtn.click()
        const message2 = await this.page.locator(".error-message-container.error").textContent()
        console.log("Error message: " + message2)
        await expect(this.page.locator(".error-message-container.error")).toHaveText(message2)// check error message is coming or not
        await expect(this.page.locator(".error-message-container.error")).toBeVisible(message2)
    }

    async emptypassword(username) {
        // login feature for empty pasword
        await this.username.fill(username)
        await this.password.fill("")
        await this.loginbtn.click()
        const message3 = await this.page.locator(".error-message-container.error").textContent()
        console.log("Error message: " + message3)
        await expect(this.page.locator(".error-message-container.error")).toHaveText(message3)// check error message is coming or not
        await expect(this.page.locator(".error-message-container.error")).toBeVisible(message3)

    }

    async validcredntails(username,password) {
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginbtn.click()
    }
}