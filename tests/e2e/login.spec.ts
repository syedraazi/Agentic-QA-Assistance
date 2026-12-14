import {test, expect} from '@playwright/test'

// TC01 - Valid login
test("Verify Login with Valid Credentials", async ({page}) => {

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce"); 
    await page.locator("#login-button").click();    

    //Verify successful login
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
   
    //Verify Products heading
    await expect(page.getByText("Products")).toHaveText("Products");

});