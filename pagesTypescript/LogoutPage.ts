import { expect,Locator,Page  } from "@playwright/test";
export class LogoutPage {

    page:Page
    sidebarbtn:Locator
    logoutbtn:Locator
    
    constructor(page:Page) {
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