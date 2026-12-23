import test, { expect } from "@playwright/test";


test("locatortest2", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    await page.locator("#single-input-field").fill("ABC")
    await page.getByRole("button", { name: "Show Message" }).click()
    await page.locator("#value-a").fill("65")
    await page.locator("#value-b").fill("35")
    const btn= page.getByRole("button", { name: "Get Total" })
    await btn.click()

    await btn.screenshot({ path: "screenshot/image2.png"})
    await page.screenshot({ path: `screenshot/image-${Date.now()}.png`,fullPage:true})




    await page.waitForTimeout(2000)
})

test("visualcomparison", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    await expect(page).toHaveScreenshot('screenshot/home.png')


    await page.waitForTimeout(2000)
})



