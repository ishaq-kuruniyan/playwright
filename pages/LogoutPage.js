import { expect } from "@playwright/test";
export class LogoutPage {

    constructor(page) {
        this.sidebarbtn = page.locator("#react-burger-menu-btn")
        this.logoutbtn = page.locator("#logout_sidebar_link")
        this.page = page
    }

    async logout() {

        await this.sidebarbtn.click()
        await this.logoutbtn.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/")

    }

}