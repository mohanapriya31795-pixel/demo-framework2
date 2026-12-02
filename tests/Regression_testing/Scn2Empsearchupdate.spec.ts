import { test,expect } from "@playwright/test";
import Loginreuse from "./Pageobjectmodel/loginpage.page";
import data from "./Pageobjectmodel/login.json";

//valid data
test("Login Test", async ({ page }) => {
for (let testdata of data.valid) {
let LoginPage = new Loginreuse(page);
await LoginPage.loginMethod(
testdata.url,
testdata.username,
testdata.password
);
}
await page.getByRole("link",{name:"PIM"}).click();
await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList");
await page.locator('//input[@class="oxd-input oxd-input--active"]').nth(1).fill("5343");

await page.locator('//button[@type="submit"]').click();
await page.getByRole('cell',{name:"Mohana priya"}).click();

await page.getByPlaceholder("Last Name",{exact:true}).fill("Rajendran");
await page.locator('//button[@type="submit"]').nth(0).click();

await expect(page.getByText("Successfully updated")).toBeVisible();

});
//invalid data
// test("Pom-method+DDT",async({page})=>{

//  for(let testdata of data.invalid)   {

// let LoginPage=new Loginreuse(page);

// await LoginPage.loginMethod(testdata.url,testdata.username,testdata.password);

//  }

// });


