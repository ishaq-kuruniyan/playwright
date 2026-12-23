import { test, expect } from '@playwright/test';
import { gettoken } from '../../Utils/authhelper.js';
import { getbookingId } from '../../Utils/authhelper.js';

test('PUTcall', async ({ request }) => {

    const token = await gettoken(request)
    const updatedata = {
        "firstname": "James",
        "lastname": "Brown",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "Breakfast"
    }

    const bookingID = await getbookingId(request)

    const response = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingID}`,
        {
            headers: {
                "Content-Type": "application/json", "Accept": "application/json",
                "Cookie": `token=${token}`
            }, data: updatedata
        })
    const responseJson = await response.json()
    console.log(responseJson)





})

