import { After, AfterStep, Before, BeforeStep, setDefaultTimeout, Status } from "@cucumber/cucumber";
import { PageManager } from "../../pages/PageManager.js";
import { chromium } from "@playwright/test";



setDefaultTimeout(60 * 1000)
Before(async function () {
    console.log("Before hooks run before firts step each scenario ")
    this.browser = await chromium.launch({ headless: false })
    this.context = await this.browser.newContext()
    this.page = await this.context.newPage()
    this.POM = new PageManager(this.page)

})
BeforeStep(function () {
    console.log("runs before every step in scenario")
})

AfterStep(async function ({ result }) {
    console.log("Runs after each step in scenario")
    if (result.status === Status.FAILED) {
        await this.page.screenshot({ path: "failed_screensshot.png", fullpage: true })

    }
})
After(async function () {
    console.log("Runs after last step in scenario")
    if (this.page) {
        await this.page.close()
    }
    if (this.context) {
        await this.context.close()
    }
    if (this.browser) {
        await this.browser.close()
    }
})