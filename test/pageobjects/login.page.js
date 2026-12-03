import { $ } from '@wdio/globals'
import Page from './page.js';
import VarPage from './var.page.js';

class LoginPage extends Page {
   
    async login (username, password) {
       await VarPage.inputUsername.setValue(username);
       await VarPage.inputPassword.setValue(password);
       await VarPage.btnSubmit.click();

       try {
    await VarPage.btnLogout.waitForDisplayed({ timeout: 5000 })
} catch (e) {
    await browser.refresh()
    await VarPage.btnLogout.waitForDisplayed({ timeout: 5000 })
}


   }




   open () {
       return super.open('login');
   }

  
}

export default new LoginPage();
