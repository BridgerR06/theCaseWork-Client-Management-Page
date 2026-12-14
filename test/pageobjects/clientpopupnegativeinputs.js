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
    async errorMessageTrue() {await (await Var.error).waitForDisplayed({ timeout: 6000 });}
    async errorMessageFalse() {await expect(Var.error).not.toBeDisplayed({ wait: 6000 });}








}
export default new NegativeInputs ();