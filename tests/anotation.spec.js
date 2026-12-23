import test from "@playwright/test";

test.fixme("teststep1", async ({ page }) => {

    console.log("Running test step 1")
})

test.skip("teststep2", async ({ page }) => { // skip the function
    
    console.log("Running test step 2 ")
})

test("teststep3", async ({ page }) => {

    test.fail()
    await expect(1).toBe(2)
    console.log("Running test step 3 ")

})

test("teststep4", async ({ page }) => {

    test.slow()
    console.log("Running test step 4")
    
})