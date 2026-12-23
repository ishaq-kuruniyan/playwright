import test, { expect } from "@playwright/test"
import { PageManager } from "../pagesTypescript/PageManager.ts"
import testdata from "../Utils/testdata.json"
// const teststring = JSON.stringify(testdata)
// const testobj = JSON.parse(teststring)


for (const testobj of testdata){
test(`project ${testobj.TC_id}`, async ({ page }) => {



    const POM = new PageManager(page)
    const Lp = POM.getloginpage()
    const Pp = POM.getProductPage()
    const Cp = POM.getCrtPage()
    const Ck = POM.getCheckout()
    const lg = POM.getLogoutPage()

    //login
    await Lp.navigatePage()
    await Lp.emptyusername(testobj.password)
    await Lp.validatewrongpassowrd(testobj.username, testobj.invalidpassword)
    await Lp.emptypassword(testobj.username)
    await Lp.validcredntails(testobj.username, testobj.password)

    // product page
    await Pp.navigatePage()
    await Pp.sortatoz()
    await Pp.sortztoa()
    await Pp.sorthightolow()
    await Pp.sortlowtohigh()
    await Pp.addtocart(testobj.myproduct)

    //cart page
    await Cp.cartpage(testobj.myproduct)

    // checkout page
    await Ck.checkout(testobj.firstname, testobj.lastname, testobj.zip)

    //logoutpage

    await lg.logout()




    await page.waitForTimeout(20000)
})
}