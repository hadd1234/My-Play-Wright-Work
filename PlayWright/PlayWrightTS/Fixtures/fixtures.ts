import {test as base, expect} from '@playwright/test'
import {HomePage} from '../PageModel/HomePage'
import {LoginPage} from '../PageModel/LoginPage'

export const basetest = base.extend<{homepage:HomePage,loginpage:LoginPage}>({
    homepage: async({page},use)=>{
    const homePage = new HomePage(page);
    await homePage.goto("https://www.automationexercise.com/");
    await use(homePage)},
    
    loginpage: async({page},use)=>{
        const loginPage = new LoginPage(page);
        await use(loginPage);
    }
})