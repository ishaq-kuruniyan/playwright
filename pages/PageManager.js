import { LoginPage } from "../pages/LoginPage.js"
import { ProductPage } from "../pages/ProductPage.js"
import { CartPage } from "../pages/CartPage.js"
import { Checkout } from "../pages/Checkout.js"
import { LogoutPage } from "../pages/LogoutPage.js"

export class PageManager {

    constructor(page) {
        this.Lp = new LoginPage(page)
        this.Pp = new ProductPage(page)
        this.Cp = new CartPage(page)
        this.lg = new LogoutPage(page)
        this.Ck = new Checkout(page)
    }

    getloginpage(){
        return this.Lp
    }
    getProductPage(){
        return this.Pp
    }
    getCrtPage(){
        return this.Cp
    }
    getLogoutPage(){
        return this.lg
    }
    getCheckout(){
        return this.Ck
    }

}