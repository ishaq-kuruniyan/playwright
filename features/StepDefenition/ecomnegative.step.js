import { Given, When, Then } from "@cucumber/cucumber";
import { PageManager } from "../../pages/PageManager.js";

Given('Login application with wrongpassword {string} and {string}', async function (username, invalidpassword) {

    const Lp = this.POM.getloginpage()
    await Lp.navigatePage()
    await Lp.validatewrongpassowrd(username, invalidpassword)
});

When('user select a  login button', async function () {

});

Then('verify error message', async function () {

});
