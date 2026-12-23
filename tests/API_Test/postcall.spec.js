

import { test, expect } from '@playwright/test';
import { gettoken } from '../../Utils/authhelper.js';
import { getbookingId} from '../../Utils/authhelper.js';

test('POST call', async ({ request }) => {

    const token = await gettoken(request)
    const bookingID = await getbookingId(request)



})

















