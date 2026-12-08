import { $ } from '@wdio/globals'
import Var from './var.js';
import Basic from './Basic.js';

class Login extends Basic {
   
    async loginBridgersUser (username, password) {
       await Var.inputUsername.setValue(username);
       await Var.inputPassword.setValue(password);
       await Var.btnSubmit.click();

       try {
    await Var.btnLogout.waitForDisplayed({ timeout: 5000 })
} catch (e) {
    await browser.refresh()
    await Var.btnLogout.waitForDisplayed({ timeout: 5000 })
}


   }




   openCaseWork () {
       return super.openCaseWork('login');
   }

  
}

export default new Login();
