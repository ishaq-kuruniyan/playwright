import { expect, Locator, Page } from "@playwright/test"
export class ProductPage {
    page: Page
    productcount: number
    productlist: string[]
    producttitle: Locator
    sorting: Locator
    pricelist: Locator
    pricelist2: Locator
    productlist2: string[]


    constructor(page: Page) {
        this.producttitle = page.locator(".inventory_item_name")
        this.sorting = page.locator(".product_sort_container")
        this.pricelist = page.locator(".inventory_item_price")
        this.pricelist2 = page.locator(".inventory_item_price")
        this.productcount = 0
        this.productlist = []
        this.productlist2 = []
        this.page = page


    }

    async navigatePage() {

        await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
        console.log("pagetitile is " + await this.page.title())

        this.productcount = await this.producttitle.count()
        console.log(" product count is  " + this.productcount)
        this.productlist = await this.producttitle.allTextContents()
        console.log("Product List is ", this.productlist)
    }

    async sortatoz() {
        await this.sorting.selectOption("az")
        const sortatoz = [...this.productlist].sort()// take duplicate array
        await expect(this.productlist).toEqual(sortatoz)

    }

    async sortztoa() {
        await this.sorting.selectOption("za")
        this.productlist2 = await this.producttitle.allTextContents()
        const sortztoa = [...this.productlist2].sort().reverse()
        await expect(this.productlist2).toEqual(sortztoa)
    }

    async sortlowtohigh() {
        await this.sorting.selectOption("lohi")
        const pricearray = await this.pricelist.allTextContents()
        console.log("price array is ", pricearray)
        const actualprice = await pricearray.map(price => parseFloat(price.replace("$", " ")))
        console.log("Actual array is ", actualprice)
        const lowtohigh = [...actualprice].sort((a, b) => a - b)
        await expect(actualprice).toEqual(lowtohigh)
    }

    async sorthightolow() {

        await this.sorting.selectOption("hilo")

        const pricearray2 = await this.pricelist2.allTextContents()
        console.log("price array 2 is ", pricearray2)
        const actualprice2 = await pricearray2.map(price => parseFloat(price.replace("$", " ")))
        console.log("Actual array2 is ", actualprice2)
        const hightolow = [...actualprice2].sort((a, b) => b - a)
        await expect(actualprice2).toEqual(hightolow)

    }

    async addtocart(myproduct: string) {

        for (let i = 0; i < this.productcount; i++) {
            const currentprodt = await this.producttitle.nth(i).textContent()
            if (currentprodt == myproduct) {
                const addtocart = await this.page.locator(".btn.btn_primary.btn_small.btn_inventory ").nth(i)
                await addtocart.click()
                console.log("product added to cart is " + myproduct)
                break;
            }

        }
    }






}