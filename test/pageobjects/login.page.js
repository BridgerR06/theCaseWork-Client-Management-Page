import { $ } from '@wdio/globals'
import Page from './page.js';


class LoginPage extends Page {
    get inputUsername () {
       return $('input[name="username"]');
   }


   get inputPassword () {
       return $('input[name="password"]');
   }


   get btnSubmit () {
       return $('[data-testid="login-submit"]');
   }


    async login (username, password) {
       await this.inputUsername.setValue(username);
       await this.inputPassword.setValue(password);
       await this.btnSubmit.click();

       try {
    await $('[data-testid="menu-logout-button"]').waitForDisplayed({ timeout: 3000 })
} catch (e) {
    await browser.refresh()
    await $('[data-testid="menu-logout-button"]').waitForDisplayed({ timeout: 5000 })
}
   }




   open () {
       return super.open('login');
   }

  
}

export default new LoginPage();
