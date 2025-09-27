import { Locator, Page } from "@playwright/test";
import { BasePageModel } from "./BasePageModel";

export class HomePage extends BasePageModel
{
    loginLink:string = '[href="/login"]';
    productLink:string = '[href="/products"]';
    cartLink:string = '[href="/view_cart"]';
    homeLink:string = '.shop-menu.pull-right [href="/"]';
    logoutLink:string = '[href="/logout"]';
    constructor(page:Page)
    {
        super(page);
    }
    async clickOnLogin()
    {
        await this.clickOnElement(await this.getLocator(this.loginLink));
    }
    async clickOnProduct()
    {
        await this.clickOnElement(await this.getLocator(this.productLink));
    }

    async validateLooutisVisible()
    {
        await this.validateLoginisSuccessfull(await this.getLocator(this.logoutLink));
    }
}