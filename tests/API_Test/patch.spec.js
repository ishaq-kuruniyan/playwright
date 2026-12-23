import { test, expect } from '@playwright/test';
import { gettoken } from '../../Utils/authhelper.js';
import { getbookingId } from '../../Utils/authhelper.js';
test('Patch', async ({ request }) => {

    const token = await gettoken(request)
    const patchdata = {
        "firstname": "Jhon",
        "lastname": "Brown"
    }

    const bookingID = await getbookingId(request)

    const response = await request.patch(`https://restful-booker.herokuapp.com/booking/${bookingID}`,
        {
            headers: {
                "Content-Type": "application/json", "Accept": "application/json",
                "cookie": `token=${token}`
            }, data: patchdata
        })
    const responseJson = await response.json()
    console.log(responseJson)





})
