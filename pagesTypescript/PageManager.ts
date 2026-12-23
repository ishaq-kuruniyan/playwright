import { Page } from "@playwright/test"
import {LoginPage} from "../pagesTypescript/LoginPage.ts"
import {ProductPage} from "../pagesTypescript/ProductPage.ts"
import {CartPage} from "../pagesTypescript/CartPage.ts"
import {LogoutPage} from "../pagesTypescript/LogoutPage.ts"
import {Checkout} from "../pagesTypescript/Checkout.ts"



export class PageManager {
    page: Page
    Lp:LoginPage
    Pp:ProductPage
    Cp:CartPage
    lg:LogoutPage
    Ck:Checkout

    constructor(page: Page) {
        this.Lp = new LoginPage(page)
        this.Pp = new ProductPage(page)
        this.Cp = new CartPage(page)
        this.lg = new LogoutPage(page)
        this.Ck = new Checkout(page)
        this.page = page
    }

    getloginpage() {
        return this.Lp
    }
    getProductPage() {
        return this.Pp
    }
    getCrtPage() {
        return this.Cp
    }
    getLogoutPage() {
        return this.lg
    }
    getCheckout() {
        return this.Ck
    }

}