import { browser, expect } from '@wdio/globals'
import Basic from './basic.js'
import Login from '../pageobjects/caseworklogin.js'
import ClientWindow from '../pageobjects/clientwindow.js'
import SortButton from '../pageobjects/sortbutton.js'
import Var from '../pageobjects/var.js'
import SelectButton from '../pageobjects/selecting.js'
import ClientCreation from '../pageobjects/clientwindowcreateclient.js'
import PhoneNumber from '../pageobjects/clientpopupphonenumbers.js'

class NegativeInputs extends Basic {
async clientBadCity(city= '123') { 
     await ClientWindow.nameClient(Var.clientName)
            await ClientCreation.clientCity(city)
            expect(await this.errorMessage()).toBe(true)
            expect(await ClientWindow.isCreateClientEnabled()).toBe(false)
            await ClientCreation.clientCity(Var.blankInput)
            expect(await this.errorMessage()).toBe(false);
            expect(await ClientWindow.isCreateClientEnabled()).toBe(true)
 }
    async clientBadState(state) { await Var.clientStateInput.setValue(state); }
    async clientBadZip(zip) { await Var.clientZipInput.setValue(zip); }
    async errorMessage() { return await Var.error.isDisplayed() }









}
export default new NegativeInputs ();