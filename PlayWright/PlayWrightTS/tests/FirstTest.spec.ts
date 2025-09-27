
import { test, expect, chromium } from "@playwright/test";
import { dismissAlert, downloadFile, handleAlert } from "../ActionUtility/Actions";
/*
test('Validation Installation text', async({page})=>{
    await page.goto("https://playwright.dev/");
    await page.locator(".getStarted_Sjon").click();
    await expect(page.locator(".theme-doc-markdown.markdown h1")).toHaveText("Installation");
}) */

test ("find locators on the page",async({page})=>
{
   // await page.goto("https://the-internet.herokuapp.com/");
   // await page.getByRole('link', {name: 'Checkboxes'}).click();
   // await page.getByRole('checkbox',{name: ' checkbox 1'}).check();
  // await page.getByText("Checkboxes").click();
  //await page.goto("https://selectorshub.com/xpath-practice-page/");
  //await page.getByPlaceholder("Enter your company").nth(0).fill("xyz");
  //await page.goto("https://playwright.dev/");
  //await expect(page.getByAltText('Playwright logo')).toBeVisible();
   // await page.goto("https://selectorshub.com/xpath-practice-page/");
   // await page.getByTitle('Email').pressSequentially('DDD@gmail.com');
   //await page.goto ("https://the-internet.herokuapp.com/");
  // await page.getByRole('link',{name: 'Form Authentication'}).click();
  // await page.getByLabel('username').pressSequentially('tomsmith');
 //  await page.getByLabel('password').pressSequentially('SuperSecretPassword!')
 //  await page.getByRole('button').click();

   await page.goto ("https://the-internet.herokuapp.com/");
   await page.getByRole('link', {name: 'Dropdown'}).click();
   //await page.locator('#dropdown').selectOption({value: "1"});
   await page.locator('#dropdown').selectOption({label: 'Option 1'});
   await page.locator('#dropdown').selectOption({index: 2});

})

test ('Download file example', async({page})=>{
await page.goto("https://the-internet.herokuapp.com");
await page.locator('[href="/download"]').click();
//downloadFile(page, '[href="download/test.txt"]');
const downloadEvent = page.waitForEvent('download');
await page.locator('[href="download/test.txt"]').click();
const download = await downloadEvent;
await download.saveAs('./Downloads/'+download.suggestedFilename());
})

test('Alert JS Popup', async({page})=>{
await page.goto("https://the-internet.herokuapp.com");
await page.locator('[href="/javascript_alerts"]').click();
await page.locator('[onclick="jsAlert()"]').click();
page.on('dialog', async(dialog)=>{
await page.waitForTimeout(3000);
console.log(dialog.message);
dialog.accept();
})
await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
})

test ('Confirm JS Popup example', async({page})=>{
await page.goto("https://the-internet.herokuapp.com");
await page.locator('[href="/javascript_alerts"]').click();
handleAlert(page, '[onclick="jsConfirm()"]');
//page.on('dialog', async(dialog)=>{
//await page.waitForTimeout(3000);
//console.log(dialog.message);
//dialog.accept();
//})
//await page.locator('[onclick="jsConfirm()"]').click();
await expect(page.locator('#result')).toHaveText('You clicked: Ok');
})

test ('Confirm JS Dismiss Popup example', async({page})=>{
await page.goto("https://the-internet.herokuapp.com");
await page.locator('[href="/javascript_alerts"]').click();
dismissAlert(page, '[onclick="jsConfirm()"]');
//page.on('dialog', async(dialog)=>{
//await page.waitForTimeout(3000);
//console.log(dialog.message);
// dialog.dismiss();
// })
// await page.locator('[onclick="jsConfirm()"]').click();
await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
})

test('Prompt JS Popup accept example', async({page})=>{
await page.goto("https://the-internet.herokuapp.com");
await page.locator('[href="/javascript_alerts"]').click();
//dismissAlert(page, '[onclick="jsConfirm()"]');
page.on('dialog', async(dialog)=>{
await page.waitForTimeout(3000);
console.log(dialog.message);
dialog.accept("XYZ");
})
await page.locator('[onclick="jsPrompt()"]').click();
await expect(page.locator('#result')).toHaveText('You entered: XYZ');
})

test('Page using browser object', async()=>{
  const browser = await chromium.launch({headless:false});
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://the-internet.herokuapp.com");
await page.locator('[href="/javascript_alerts"]').click();
//dismissAlert(page, '[onclick="jsConfirm()"]');
page.on('dialog', async(dialog)=>{
await page.waitForTimeout(3000);
console.log(dialog.message);
dialog.accept("XYZ");
})
await page.locator('[onclick="jsPrompt()"]').click();
await expect(page.locator('#result')).toHaveText('You entered: XYZ');
})

test('new page example', async({context})=>{
  const page = await context.newPage();
  await page.goto("https://the-internet.herokuapp.com");
  await page.locator('[href="/windows"]').click();
  const newPageEvent = context.waitForEvent('page');
  await page.locator('[href="/windows/new"]').click();
  const newPage = await newPageEvent;
  await expect (await newPage.locator('.example h3')).toHaveText('New Window');
  await expect (await page.locator('.example h3')).toHaveText('Opening a new window');
});

test('Authentication pop-up handle by playright config', async({page})=>
{
  await page.goto('https://the-internet.herokuapp.com/');
  await page.locator('[href="/digest_auth"]').click();
  await expect(page.locator('.example p')).toContainText("Congratulations! You must have the proper credentials.");

});

test('Authentication pop-up handle at test level', async({browser})=>
{
  const context = await browser.newContext({
    httpCredentials:{
      username: 'admin',
      password: 'admin'
    }
  })
  const page = await context.newPage();
  await page.goto('https://the-internet.herokuapp.com/');
  await page.locator('[href="/digest_auth"]').click();
  await expect(page.locator('.example p')).toContainText("Congratulations! You must have the proper credentials.");

});

test('drag and drop', async({page})=>{
await page.goto("https://the-internet.herokuapp.com/");
await page.locator('[href="/drag_and_drop"]').click();
await page.locator('#column-a').dragTo(page.locator('#column-b'));
await expect(page.locator('#column-a')).toHaveText('B');
await expect(page.locator('#column-b')).toHaveText('A');
});

test.describe.only('These are mouse hover methods', async()=>{
test.beforeAll('This is before all method',async()=>{
  console.log("This is before all block for mouse hover method");
})

test.beforeEach('Before each test', async({page})=>{
console.log("Before each test launch url");
await page.goto("https://the-internet.herokuapp.com/");
})

test.afterEach('After each test', async()=>{
  console.log("This execute after each test");
})

test.afterAll('After all test', async()=>{
  console.log("This will execute after all tests");
})

test('@Smoke Hover Test', async({page})=>{
await test.step('Click on link', async()=>{
await page.locator('[href="/hovers"]').click();
})
await test.step('Hover the mouse', async()=>{
await page.getByAltText('User Avatar').nth(0).hover();
})
await test.step('Asstert name', async()=>{
await expect(page.locator('.figcaption h5').nth(0)).toHaveText('name: user1');
})
await test.step('Print text', async()=>{
const text = await page.locator('.example p').textContent();
console.log(text);
})
});

test('@demo Hover Test with waitForTimeOut ', async({page})=>{

const locator = page.locator('[href="/hovers"]');
await locator.waitFor({state:'attached', timeout: 3000});
await page.waitForLoadState('load');
await page.locator('[href="/hovers"]').click();
await page.waitForTimeout(3000);
await page.getByAltText('User Avatar').nth(0).hover();
await expect(page.locator('.figcaption h5').nth(0)).toHaveText('name: user1');
const text = await page.locator('.example p').textContent();
console.log(text);
expect(text).toBe("Hover over the image for additional information");
});

test('@regression Hover Test with Assertion ', async({page})=>{

const locator = page.locator('[href="/hovers"]');
await locator.waitFor({state:'attached', timeout: 3000});
await page.waitForLoadState('load');
await page.locator('[href="/hovers"]').click();
await page.waitForTimeout(3000);
await page.getByAltText('User Avatar').nth(0).hover();
const captionLocator=page.locator('.figcaption h5').nth(0); 
await expect.soft (captionLocator).toBeVisible(); // Locator Assersions
await expect.soft (captionLocator).toBeEnabled();
await expect.soft(page.locator('.figcaption h5').nth(0)).toHaveText('name: user1');
const text = await page.locator('.example p').textContent();
console.log(text);
expect(text).toBe("Hover over the image for additional information");//General Assertion
await expect.soft(page).toHaveTitle('The Internet'); // page assertion
await expect.soft(page).toHaveURL('https://the-internet.herokuapp.com/hovers');
});
})



