import {test,expect} from "@playwright/test"


test("getcall", async ({ request }) => {

    const data = await request.get("https://jsonplaceholder.typicode.com/posts/1")
    //    console.log(data)
    const datajson = await data.json()
    console.log(datajson)

    const statuscode = data.status()  // gives status code
    console.log(statuscode)

    const dataset = data.statusText()
    console.log(dataset)

    await expect(statuscode).toBe(200)
    await expect(dataset).toBe("OK")
    expect(data.ok()).toBeTruthy()
    expect(datajson).toHaveProperty("userId",1)
    expect(datajson.body).toContain("molestiae")


})