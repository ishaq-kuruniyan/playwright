import test from '@playwright/test';

test("mytest",async({page})=>{
    await page.goto("https://www.obsqurazone.com/")
})

//npx playwright test childwindow.spec.js

//git init
//git status
//git add . 
//git config --global  user.name "ishaqkuruniyan"
//git config --global  user.email "muhdishaqk10@gmail.com"
//git commit -m "first commit"
//git push -u origin main

// npm run config_run singleform.spec.js
// npx playwright test jsalert.spec.js  --config=playwright.config1.js --project=chromeproject

//npm run config_run locators.spec.js  
//npx playwright jsalert.spec.js  --config=playwright.config1.js

//npx cucumber-js --tags "@positive"