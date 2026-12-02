import {test,expect} from "@playwright/test"

test.beforeEach(async({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

await expect(page.getByPlaceholder("Username")).toBeVisible();

await expect(page.getByPlaceholder("Password")).toBeVisible();

await page.getByPlaceholder("Username",{exact:true}).fill("Admin");

await page.getByPlaceholder("Password",{exact:true}).fill("admin123");

await page.getByRole("button",{name:"Login"}).click();

await expect(page).toHaveURL(/dashboard/);

})

test("Regression login",async({page})=>{

await page.locator('.oxd-userdropdown-tab').click();

await expect(page.getByText('Logout',{exact:true})).toBeVisible();

await page.getByText('Logout',{exact:true}).click();

await expect (page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

await expect(page.getByPlaceholder("Username")).toBeVisible();

await expect (page.getByPlaceholder("Password")).toBeVisible();


})