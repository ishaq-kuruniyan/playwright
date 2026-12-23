import { test, expect } from '@playwright/test';

export async function gettoken(request) {
    const authData = {
        "username": "admin",
        "password": "password123"
    }
    const response = await request.post('https://restful-booker.herokuapp.com/auth',
        { headers: { "Content-Type": "application/json" }, data: authData })
    const responseJson = await response.json()
    console.log(responseJson)
    await expect(responseJson.token).not.toBeNull()

    return responseJson.token


}
export async function getbookingId(request){

    const bookingData = {
        "firstname": "Jim",
        "lastname": "Brown",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "Breakfast"
    }
    const response1 = await request.post('https://restful-booker.herokuapp.com/booking',
        {
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
    
            },
            data: bookingData
        })
    const responseJson1 = await response1.json()
    console.log(responseJson1)
    expect(response1.status()).toBe(200)
    expect(response1.statusText()).toBe("OK")
    expect(responseJson1.bookingid).not.toBeNull()
    expect(responseJson1).toHaveProperty("booking")
    expect(responseJson1.booking).toHaveProperty("firstname", "Jim")
    expect(responseJson1.booking.firstname).toBe(bookingData.firstname)

    return responseJson1.bookingid

}