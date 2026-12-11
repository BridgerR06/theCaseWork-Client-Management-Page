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
async clientBadCity(city) {(await Var.clientCityInput).setValue(city)}
    async clientBadState(state) { await Var.clientStateInput.setValue(state); }
    async clientBadZip(zip) { await Var.clientZipInput.setValue(zip); }
    async errorMessage() {
    try {
        await (await Var.error).waitForDisplayed({ timeout: 3000 });
        return true;
    } catch (error) {
        return false;
    }
}








}
export default new NegativeInputs ();