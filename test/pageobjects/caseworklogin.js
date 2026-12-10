import { browser, expect } from '@wdio/globals'
import Basic from './basic.js'
import ClientWindow from '../pageobjects/clientwindow.js'
import SortButton from '../pageobjects/sortbutton.js'
import Var from '../pageobjects/var.js'
import SelectButton from '../pageobjects/selecting.js'
import ClientCreation from '../pageobjects/clientwindowcreateclient.js'
import NegativeInputs from '../pageobjects/clientpopupnegativeinputs.js'
import PhoneNumber from '../pageobjects/clientpopupphonenumbers.js'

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
