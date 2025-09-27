import {expect, Locator, Page} from '@playwright/test';
export class BasePageModel
{
    page: Page;
    constructor(page)
    {
        this.page = page;
    }

async goto(url:string)
{
    console.log(`Navigate to url - ${url}`);
    await this.page.goto(url);
}

async getLocator(locator:string, nth:number=0):Promise<Locator>
{
    console.log(`Get Locator element ${locator}`);
    return this.page.locator(locator).nth(nth);
}

async clickOnElement(locator:Locator):Promise<void>
{
    console.log(`Click on element ${locator}`);
    await locator.click();
}

async fill(locator:Locator, inputString:string)
{
    console.log(`Fill the ${inputString} in the textbox`);
    await locator.fill(inputString);
}

async validateLoginisSuccessfull(locator:Locator)
{
    console.log(`Validate the element ${locator} is visible`);
    await expect(locator).toBeVisible();
}





}