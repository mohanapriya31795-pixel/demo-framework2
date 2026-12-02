//Scenario 1: Login Functionality

// Verify login using valid credentials.


import {test,expect} from "@playwright/test"

test("Login functionality",async({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

await expect(page.getByPlaceholder("Username")).toBeVisible();

await expect(page.getByPlaceholder("Password")).toBeVisible();

await page.getByPlaceholder("Username",{exact:true}).fill("Admin");

await page.getByPlaceholder("Password",{exact:true}).fill("admin123");

await page.getByRole("button",{name:"Login"}).click();

await expect(page).toHaveURL(/dashboard/);

})

// Verify login using invalid credentials.

import {test,expect} from "@playwright/test"

test("Login functionality",async({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

await page.getByPlaceholder("Username",{exact:true}).fill("Mohana");

await page.getByPlaceholder("Password",{exact:true}).fill("priya344");

await page.getByRole("button",{name:"Login"}).click();

await expect(page.getByText("invalid credentials")).toBeVisible();

})