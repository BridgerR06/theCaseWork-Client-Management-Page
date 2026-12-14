import { browser, expect } from '@wdio/globals'
import Basic from './basic.js'
import Login from '../pageobjects/caseworklogin.js'
import ClientWindow from '../pageobjects/clientwindow.js'
import SortButton from '../pageobjects/sortbutton.js'
import Var from '../pageobjects/var.js'
import SelectButton from '../pageobjects/selecting.js'
import ClientCreation from '../pageobjects/clientwindowcreateclient.js'
import NegativeInputs from '../pageobjects/clientpopupnegativeinputs.js'

class PhoneNumber extends Basic{
 async PhoneNumInput1(num) { await Var.clientPhoneNumInput1.setValue(num); }
    async addPhone() { await Var.addPhoneBtn.click(); }
    async removePhone1() { await Var.removePhoneBtn1.click(); }
    async removePhone2() { await Var.removePhoneBtn2.click(); }
    async PhoneNumInput2(num) { await Var.ClientPhoneNumInput2.setValue(num); }
    async PhoneNumInput3(num) { await Var.clientPhoneNumInput3.setValue(num); }
    async clientPhoneDropdownSelect1() { await Var.clientPhoneDropdown1.click(); await Var.clientPhoneDropdownOption1.click(); }
    async clientPhoneDropdownSelect2() { await Var.clientPhoneDropdown2.click(); await Var.clientPhoneDropdownOption2.click(); }
    async clientPhoneDropdownSelect3() { await Var.clientPhoneDropdown3.click(); await Var.clientPhoneDropdownOption3.click(); }
    async scrollDown() {(await Var.addPhoneBtn).scrollIntoView}
   










    
}
export default new PhoneNumber(); 