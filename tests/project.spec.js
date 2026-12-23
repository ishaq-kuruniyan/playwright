import test, { expect } from "@playwright/test"

test("project", async ({ page }) => {
    await page.goto("https://saucedemo.com/")
    const username = await page.locator("#user-name")
    await username.fill("standard_user")
    const password = await page.locator("#password")
    await password.fill("sdfg")
    const loginbtn = await page.locator("#login-button")
    await loginbtn.click()
    const message = await page.locator(".error-message-container.error").textContent()
    console.log("Error message: " + message)
    await expect(page.locator(".error-message-container.error")).toHaveText(message)// check error message is coming or not
    await expect(page.locator(".error-message-container.error")).toBeVisible(message)

    // login feature for empty username
    await username.fill("")
    await password.fill("sdfg")
    await loginbtn.click()
    const message2 = await page.locator(".error-message-container.error").textContent()
    console.log("Error message: " + message2)
    await expect(page.locator(".error-message-container.error")).toHaveText(message2)// check error message is coming or not
    await expect(page.locator(".error-message-container.error")).toBeVisible(message2)

    // login feature for empty pasword
    await username.fill("standard_user")
    await password.fill("")
    await loginbtn.click()
    const message3 = await page.locator(".error-message-container.error").textContent()
    console.log("Error message: " + message3)
    await expect(page.locator(".error-message-container.error")).toHaveText(message3)// check error message is coming or not
    await expect(page.locator(".error-message-container.error")).toBeVisible(message3)


    // correct username and password

    await username.fill("standard_user")
    await password.fill("secret_sauce")
    await loginbtn.click()

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    console.log("pagetitile is " + await page.title())


    const producttitle = await page.locator(".inventory_item_name")
    const productcount = await producttitle.count()
    console.log(" product count is  " + productcount)
    const productlist = await producttitle.allTextContents()
    console.log("Product List is ", productlist)

    // sorting A to Z
    const sorting = await page.locator(".product_sort_container")
    await sorting.selectOption("az")
    const sortatoz = [...productlist].sort()// take duplicate array
    await expect(productlist).toEqual(sortatoz)

    //sorting Z to A
    await sorting.selectOption("za")
    const productlist2 = await producttitle.allTextContents()
    const sortztoa = [...productlist2].sort().reverse()
    await expect(productlist2).toEqual(sortztoa)

    // sorting price based from low to high
    await sorting.selectOption("lohi")
    const pricelist = await page.locator(".inventory_item_price")
    const pricearray = await pricelist.allTextContents()
    console.log("price array is ", pricearray)
    const actualprice = await pricearray.map(price => parseFloat(price.replace("$", " ")))
    console.log("Actual array is ", actualprice)
    const lowtohigh = [...actualprice].sort((a, b) => a - b)
    await expect(actualprice).toEqual(lowtohigh)

    // sorting pric highto low

    await sorting.selectOption("hilo")
    const pricelist2 = await page.locator(".inventory_item_price")
    const pricearray2 = await pricelist2.allTextContents()
    console.log("price array 2 is ", pricearray2)
    const actualprice2 = await pricearray2.map(price => parseFloat(price.replace("$", " ")))
    console.log("Actual array2 is ", actualprice2)
    const hightolow = [...actualprice2].sort((a, b) => b - a)
    await expect(actualprice2).toEqual(hightolow)



    // checking the item added to cart 
    const myproduct = "Sauce Labs Bolt T-Shirt"
    for (let i = 0; i < productcount; i++) {
        const currentprodt = await producttitle.nth(i).textContent()
        if (currentprodt == myproduct) {
            const addtocart = await page.locator(".btn.btn_primary.btn_small.btn_inventory ").nth(i)
            await addtocart.click()
            console.log("product added to cart is " + myproduct)
            break;
        }

    }
    // cart check on selected item

    const cartlink = await page.locator(".shopping_cart_link")
    await cartlink.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
    const cartproduct = await page.locator(".inventory_item_name").allTextContents()
    console.log("added item is " + cartproduct)
    await expect(cartproduct).toContain(myproduct)

    // proceed to checkout

    const checkoutbtn = await page.locator("#checkout")
    await checkoutbtn.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
    const firstname = await page.locator("#first-name")
    await firstname.fill("Ishaq")
    const lastname = await page.locator("#last-name")
    await lastname.fill("kuruniyan")
    const zip = await page.locator("#postal-code")
    await zip.fill("676548")

    const continuebtn = await page.locator("#continue")
    await continuebtn.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")

    const finishbtn = await page.locator("#finish")
    await finishbtn.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
    const confmessage = await page.locator(".complete-header").textContent()
    console.log("order confirm text is: " + confmessage)
    await expect(confmessage).toContain("Thank you")

    // logout
    const sidebarbtn= await page.locator("#react-burger-menu-btn")
    await sidebarbtn.click()
    const logoutbtn = await page.locator("#logout_sidebar_link")
    await logoutbtn.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/")
    

   














    await page.waitForTimeout(20000)
})