import { $ } from '@wdio/globals'
import Page from './page.js';
import VarPage from './var.page.js';

class ClientWindowPage extends Page {
    async clickButton1() { await VarPage.btnPageSelect.click();await VarPage.btnCreateClientForm.waitForDisplayed({ timeout: 5000 }) }
    async clickButton2() { await VarPage.btnCreateClientForm.click();await VarPage.clientCard.waitForDisplayed({ timeout: 3000 }) }
    async clickButton3() {await VarPage.clientAddressInput.click();}
    async isCreateClientEnabled() {return await VarPage.bttnCreateClient.isEnabled();}
    async cancelClientCreation() { await VarPage.cancelBtn.click(); await VarPage.clientBackdrop.waitForDisplayed({ reverse: true, timeout: 5000 }); }
    async nameClient(name) { await VarPage.clientNameInput.setValue(name); }
    async clientCityNeg(city) { await VarPage.clientCityInput.setValue(city); }
    async clientStateNeg(state) { await VarPage.clientStateInput.setValue(state); }
    async clientZipNeg(zip) { await VarPage.clientZipInput.setValue(zip); }
    async clientCityPos(city) { await VarPage.clientCityInput.setValue(city); }
    async clientStatePos(state) { await VarPage.clientStateInput.setValue(state); }
    async clientZipPos(zip) { await VarPage.clientZipInput.setValue(zip); }
    async clientAddress(address) { await VarPage.clientAddressInput.setValue(address); }
    async clientAddress2(address2) { await VarPage.clientAddress2Input.setValue(address2); }
    async clientURL(url) { await VarPage.clientURLInput.setValue(url); }
    async errorMessage() { try { await VarPage.error.isDisplayed(); return true; } catch { return false; } }
    async PhoneNumInput1Pos(num) { await VarPage.clientPhoneNumInput1.setValue(num); }
    async addPhone() { await VarPage.addPhoneBtn.click(); }
    async removePhone1() { await VarPage.removePhoneBtn1.click(); }
    async removePhone2() { await VarPage.removePhoneBtn2.click(); }
    async PhoneNumInput2Pos(num) { await VarPage.ClientPhoneNumInput2.setValue(num); }
    async PhoneNumInput3Pos(num) { await VarPage.clientPhoneNumInput3.setValue(num); }
    async PhoneNumInput1Neg(num) { await VarPage.clientPhoneNumInput1.setValue(num); }
    async PhoneNumInput2Neg(num) { await VarPage.ClientPhoneNumInput2.setValue(num); }
    async PhoneNumInput3Neg(num) { await VarPage.clientPhoneNumInput3.setValue(num); }
    async clientPhoneDropdownSelect1() { await VarPage.clientPhoneDropdown1.click(); await VarPage.clientPhoneDropdownOption1.click(); }
    async clientPhoneDropdownSelect2() { await VarPage.clientPhoneDropdown2.click(); await VarPage.clientPhoneDropdownOption2.click(); }
    async clientPhoneDropdownSelect3() { await VarPage.clientPhoneDropdown3.click(); await VarPage.clientPhoneDropdownOption3.click(); }
    async confirmClientMessage() { await  (VarPage.clientConfirmation.waitForDisplayed({ timeout: 5000 })) }


    async createClient() { await VarPage.bttnCreateClient.click(); await VarPage.clientBackdrop.waitForDisplayed({ reverse: true, timeout: 5000 }); }
    open () {
        return super.open('clients');
    }


    

}
    export default new ClientWindowPage();