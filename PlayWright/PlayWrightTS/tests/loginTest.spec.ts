import test from "@playwright/test";
import {basetest} from "../Fixtures/fixtures";
import { HomePage } from "../PageModel/HomePage";
import { LoginPage } from "../PageModel/LoginPage";

let hompage: HomePage;
let loginpage: LoginPage;

test('validate login action in the application', async({page})=>{
   hompage = new HomePage(page);
   loginpage = new LoginPage(page);
   
   await hompage.goto("https://www.automationexercise.com/");
   await hompage.clickOnLogin();
   await loginpage.loginTOApplication('hadd1234@gmail.com', 'Esop@1234')
   await hompage.validateLooutisVisible();
})


basetest('Login test with custom fixture',async({homepage,loginpage})=>{
   await homepage.clickOnLogin();
   await loginpage.loginTOApplication('hadd1234@gmail.com', 'Esop@1234');
   await homepage.validateLooutisVisible();
})