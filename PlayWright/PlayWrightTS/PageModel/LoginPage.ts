import { BasePageModel } from "./BasePageModel";

export class LoginPage extends BasePageModel
{
    userNameField:string = '[data-qa="login-email"]';
    userPwdField:string = '[data-qa="login-password"]';
    loginBtn: string = '[data-qa="login-button"]';
    constructor(page)
    {
        super(page);
    }

    async enterUsername(userName:string)
    {
        await this.fill(await this.getLocator(this.userNameField), userName);
    }

    async enterUserPwd(password:string)
    {
        await this.fill(await this.getLocator(this.userPwdField), password);
    }

    async clickOnLogin()
    {
        await this.clickOnElement(await this.getLocator(this.loginBtn));
    }

    async loginTOApplication(userName:string, password:string)
    {
        await this.enterUsername(userName);
        await this.enterUserPwd(password);
        await this.clickOnLogin();

    }

    
}