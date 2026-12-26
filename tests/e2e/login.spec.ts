import {test, expect} from '@playwright/test'

// TC01 - Valid login
test("TC01 - Verify Login with Valid Credentials", async ({page}) => {

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce"); 
    await page.locator("#login-button").click();    

    //Verify successful login
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
   
    //Verify Products heading
    await expect(page.getByText("Products")).toHaveText("Products");
});

test("TC02 - Verify login validation for missing credentials", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");
    
    //Condition 1 - Click the Login button without entering anything.
    await page.locator("#login-button").click();

    await expect(page.locator('[data-test="error"]')).toContainText("Username is required");

    //Condition 2 - UserName entered but No Password.
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#login-button").click();

    await expect(page.locator('[data-test= "error"]')).toContainText("Password is required");

    //Condition 3 - UserName Empty but Password entered.
    await page.locator("#user-name").clear();
    await page.locator("#password").fill("secret_sauce"); 
    await page.locator("#login-button").click();

    await expect(page.locator('[data-test="error"]')).toContainText("Username is required");
});

test("TC03 - Verify login with invalid username and password", async({page})=> {

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("invalid_user");
    await page.locator("#password").fill("invalid_sauce"); 
    await page.locator("#login-button").click();

    await expect(page.locator("[data-test='error']")).toContainText("Username and password do not match");
});

test("TC04 – Verify inventory page heading and product details",async({page})=>{

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce"); 
    await page.locator("#login-button").click();

    // Assertions to check all the products are listed in our case it's 6
    await expect(page.locator("[data-test='title']")).toContainText("Products");
    await expect(page.locator("//div[@class='inventory_item']")).toHaveCount(6);
    await expect(page.locator(".inventory_item_name")).toHaveCount(6);
    await expect(page.locator(".inventory_item_price")).toHaveCount(6);
    await expect(page.getByRole("button", { name: "Add to cart" })).toHaveCount(6);
    //await expect(page.getByText("Add to cart")).toHaveCount(6);
});

test("TC05 - Verify adding multiple products to the shopping cart and checking the cart badge count", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce"); 
    await page.locator("#login-button").click();

    await page.getByRole('button',{name: "Add to cart"}).nth(0).click();
    await page.getByRole('button',{name: "Add to cart"}).nth(1).click();

    await expect(page.locator(".shopping_cart_badge")).toHaveText("2"); //to check the text/count
});

test("TC06 - Verify cart product details and remove a product", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce"); 
    await page.locator("#login-button").click();

    // Add Products and don't use nth() as it will change the index value as Add will be replaced with Remove later
    await page.locator("[data-test='add-to-cart-sauce-labs-backpack']").click();
    await page.locator("[data-test='add-to-cart-sauce-labs-bike-light']").click();

    await page.locator(".shopping_cart_link").click();
    await expect(page).toHaveTitle("Swag Labs");
    
    // Verify Cart Title
    await expect(page.locator("[data-test='title']")).toContainText("Your Cart");
    
    // verify the same product is added
    
    //Product 1
    await expect(page.locator(".inventory_item_name").nth(0)).toContainText("Sauce Labs Backpack");
    await expect(page.locator(".cart_quantity").nth(0)).toHaveText("1");
    await expect(page.locator(".inventory_item_price").nth(0)).toHaveText("$29.99");
    
    //Product 2
    await expect(page.locator(".inventory_item_name").nth(1)).toContainText("Sauce Labs Bike Light");
    await expect(page.locator(".cart_quantity").nth(1)).toHaveText("1");
    await expect(page.locator(".inventory_item_price").nth(1)).toHaveText("$9.99");

    //Remove Sauce Labs Backpack
    await page.locator("[data-test='remove-sauce-labs-backpack']").click();

    // Cart Badge should have update quantity
    await expect (page.locator(".shopping_cart_badge")).toHaveText("1");

    // Verify Sauce Labs Bike Light is still displayed
    await expect(page.locator(".inventory_item_name")).toHaveText("Sauce Labs Bike Light");
    
    // Verify Sauce Labs Backpack is removed and count is 0 using Filter()
    await expect(page.locator(".inventory_item_name").filter({ hasText: 'Sauce Labs Backpack'})).toHaveCount(0);
});

test("TC07 - Verify checkout validation for missing customer information", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce"); 
    await page.locator("#login-button").click();

    


});