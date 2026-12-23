import { Given, When, Then } from "@cucumber/cucumber";


Given('Login application with {string} and {string}', async function (username, password) {
    
    const Lp = this.POM.getloginpage()
    await Lp.navigatePage()
    await Lp.validcredntails(username, password)
});

When('user select a  {string} and added to the cart', async function (productname) {

   const Pp = this.POM.getProductPage()
    await Pp.navigatePage()
    await Pp.addtocart(productname)

});

Then('Verify the product {string} is in cart', async function (productname) {

    const Cp = this.POM.getCrtPage()
    await Cp.cartpage(productname)


});


When('Enter the user details {string},{string},{string} and proceed with checkout', async function (firstname, lastname, zipcode) {

    const Ck = this.POM.getCheckout()
    await Ck.checkout(firstname, lastname, zipcode)


});

Then('verify the order placed', async function () {

    const lg = this.POM.getLogoutPage()
    await lg.logout()
});