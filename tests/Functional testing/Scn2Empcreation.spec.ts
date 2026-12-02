import {test,expect} from "@playwright/test"

test("Employee creation",async({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

await page.getByPlaceholder("Username",{exact:true}).fill("Admin");

await page.getByPlaceholder("Password",{exact:true}).fill("admin123");

await page.getByRole("button",{name:"Login"}).click();    

await expect(page).toHaveURL(/dashboard/)
await page.getByRole("link",{name:"PIM"}).click();


await page.getByRole("button",{name:"Add"}).click();

await page.getByPlaceholder("First Name",{exact:true}).fill("Mohana");

await page.getByPlaceholder("Middle Name",{exact:true}).fill("priya");

await page.getByPlaceholder("Last Name",{exact:true}).fill("R");

await page.locator('.oxd-input').nth(4).fill("5343");

await page.locator("input[type='file']").setInputFiles("tests/dataimage/Photo (2).jpg");

await page.getByRole("button",{name:"Save"}).click();

await expect(page.getByText("Successfully saved")).toBeVisible();

});