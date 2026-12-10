import { browser, expect } from '@wdio/globals'
import Basic from './basic.js'
import Login from '../pageobjects/caseworklogin.js'
import SortButton from '../pageobjects/sortbutton.js'
import Var from '../pageobjects/var.js'
import SelectButton from '../pageobjects/selecting.js'
import ClientCreation from '../pageobjects/clientwindowcreateclient.js'
import NegativeInputs from '../pageobjects/clientpopupnegativeinputs.js'
import PhoneNumber from '../pageobjects/clientpopupphonenumbers.js'

class ClientWindow extends Basic {
    async clickClientPage() { await Var.btnPageSelect.click();await Var.btnCreateClientForm.waitForDisplayed({ timeout: 5000 }) }
    async clickCreate() { await Var.btnCreateClientForm.click();await Var.clientCard.waitForDisplayed({ timeout: 3000 }) }
    async clickOffInput() {await Var.clientAddressInput.click();}
    async isCreateClientEnabled() {return await Var.bttnCreateClient.isEnabled();}
    async cancelClientCreation() { await Var.cancelBtn.click(); await Var.clientBackdrop.waitForDisplayed({ reverse: true, timeout: 5000 }); }
    async nameClient(name) { await Var.clientNameInput.setValue(name); }
    async createClient() { await Var.bttnCreateClient.click(); await Var.clientBackdrop.waitForDisplayed({ reverse: true, timeout: 5000 }); }
    openCaseWork () {return super.openCaseWork('account/clientsParties');}

    
    

}
    export default new ClientWindow();