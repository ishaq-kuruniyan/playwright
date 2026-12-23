import { test, expect } from '@playwright/test';
import { gettoken } from '../../Utils/authhelper.js';
import { getbookingId } from '../../Utils/authhelper.js';
test('delete', async ({ request }) => {

    const token = await gettoken(request)
    // const deleteddata = {
        
    // }

    const bookingID = await getbookingId(request)

    const response = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingID}`,
        {
            headers: {
                "Content-Type": "application/json", 
                "cookie": `token=${token}`,
            }
        })
   expect(response.status()).toBe(201);
expect(await response.text()).toBe('Created');





})
