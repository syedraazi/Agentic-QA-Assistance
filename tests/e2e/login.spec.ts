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

    // Add Products and don't use nth() as it will change the index value as Add will be replaced with Remove later
    await page.locator("[data-test='add-to-cart-sauce-labs-backpack']").click();
    await page.locator(".shopping_cart_link").click();
    await page.locator("[data-test='checkout']").click();
    
    //Condition A: First name (empty)
    await page.getByPlaceholder("Last Name").fill("abc");
    await page.getByPlaceholder("Zip/Postal Code").fill("a2b 2p5");
    await page.locator("[data-test='continue']").click();

    await expect(page.locator("[data-test='error']")).toContainText("First Name is required"); 
    
    //Condition B: Last name (empty)
    await page.getByPlaceholder("First Name").fill("abc");
    await page.getByPlaceholder("Last Name").clear(); //need to clear the field for next condition validation
    await page.getByPlaceholder("Zip/Postal Code").fill("a2b 2p5");
    await page.locator("[data-test='continue']").click();
    
    await expect(page.locator("[data-test='error']")).toContainText("Last Name is required");

    //Condition C: Postal code (empty)
    await page.getByPlaceholder("First Name").fill("abc");
    await page.getByPlaceholder("Last Name").fill("abc");
    await page.getByPlaceholder("Zip/Postal Code").clear(); //need to clear the field for next condition validation
    await page.locator("[data-test='continue']").click();

    await expect(page.locator("[data-test='error']")).toContainText("Postal Code is required");

});

test("TC08 - Verify sorting products by price from low to high", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce"); 
    await page.locator("#login-button").click();

    //await page.locator("[data-test='product-sort-container']");
    await page.locator("[data-test='product-sort-container']").selectOption("Price (low to high)");
    
    // Expected first item: Sauce Labs Onesie ($7.99)
    await expect(page.locator("[data-test='item-2-title-link']")).toContainText("Sauce Labs Onesie");
    //OR USE -> await page.locator("[data-test='product-sort-container']").selectOption("lohi");
    await expect(page.locator("[data-test='inventory-item-price']").nth(0)).toHaveText("$7.99");
});

test('TC09 - Verify logout and ensure inventory page is inaccessible after logout',async({page})=>{

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce"); 
    await page.locator("#login-button").click();

    await page.getByRole('button',{name:'Open Menu'}).click();
    await page.getByRole('button',{name:'Logout'}).click();

    await expect(page).toHaveTitle('Swag Labs');
    await expect(page).toHaveURL("https://www.saucedemo.com/");

    // Verify that a logged-out user cannot access the inventory page directly so it redirects to Login page
    await page.goto("https://www.saucedemo.com/inventory.html");
    // Attempt direct access to the inventory page after logout and verify redirection to login.
    await expect(page).toHaveURL("https://www.saucedemo.com/");
});

test("TC10 - Verify successful checkout with valid customer information", async ({ page }) => {

    const expectedPayment = "SauceCard #31337";
    const expectedShipping = "Free Pony Express Delivery!";
    const expectedSubtotal = "Item total: $29.99";
    const expectedTax = "Tax: $2.40";
    const expectedTotal = "Total: $32.39";

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce"); 
    await page.locator("#login-button").click();

    await page.locator("[data-test='add-to-cart-sauce-labs-backpack']").click();
    await page.locator(".shopping_cart_link").click();

    await expect(page.locator(".inventory_item_name").nth(0)).toContainText("Sauce Labs Backpack");
    await expect(page.locator(".cart_quantity").nth(0)).toHaveText("1");
    await expect(page.locator(".inventory_item_price").nth(0)).toHaveText("$29.99");
    await page.locator("[data-test='checkout']").click();

    await page.getByPlaceholder("First Name").fill("John");
    await page.getByPlaceholder("Last Name").fill("Doe");
    await page.getByPlaceholder("Zip/Postal Code").fill("12345");
    await page.locator("[data-test='continue']").click();

    await expect(page.locator("[data-test='title']")).toContainText("Checkout: Overview");
    await expect(page.locator(".inventory_item_name").nth(0)).toContainText("Sauce Labs Backpack");
    await expect(page.locator(".cart_quantity").nth(0)).toHaveText("1");
    await expect(page.locator(".inventory_item_price").nth(0)).toHaveText("$29.99");

    await expect(page.locator("[data-test='payment-info-value']")).toHaveText(expectedPayment);
    await expect(page.locator("[data-test='shipping-info-value']")).toHaveText(expectedShipping);
    await expect(page.locator("[data-test='subtotal-label']")).toHaveText(expectedSubtotal);
    await expect(page.locator("[data-test='tax-label']")).toHaveText(expectedTax);
    await expect(page.locator("[data-test='total-label']")).toHaveText(expectedTotal);

    await page.locator("[data-test='finish']").click();

    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
    await expect(page.locator("[data-test='title']")).toContainText("Checkout: Complete!");
    await expect(page.locator(".complete-header")).toContainText("Thank you for your order!");
    // OR you can use -> await expect(page.locator(".complete-header")).toBeVisible();
});