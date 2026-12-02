import { Locator, Page } from "@playwright/test";
class Loginreuse {
page1: Page;
txtusername: Locator;
txtpassword: Locator;
btnLogin: Locator;
constructor(page: Page) {
this.page1 = page;
this.txtusername = page.getByPlaceholder("Username",{exact:true})
this.txtpassword = page.getByPlaceholder("Password",{exact:true})
this.btnLogin = page.getByRole("button",{name:"Login"})
}
async loginMethod(url: any, username: any, password: any) {
await this.page1.goto(url);
await this.txtusername.fill(username);
await this.txtpassword.fill(password);
await this.btnLogin.click();
}
}
export default Loginreuse;