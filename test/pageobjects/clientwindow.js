import { $ } from '@wdio/globals'
import Basic from './Basic.js';
import Var from './var.js';

class ClientWindow extends Basic {
    async clickClientPage() { await Var.btnPageSelect.click();await Var.btnCreateClientForm.waitForDisplayed({ timeout: 5000 }) }
    async clickCreate() { await Var.btnCreateClientForm.click();await Var.clientCard.waitForDisplayed({ timeout: 3000 }) }
    async clickOffInput() {await Var.clientAddressInput.click();}
    async isCreateClientEnabled() {return await Var.bttnCreateClient.isEnabled();}
    async cancelClientCreation() { await Var.cancelBtn.click(); await Var.clientBackdrop.waitForDisplayed({ reverse: true, timeout: 5000 }); }
    async nameClient(name) { await Var.clientNameInput.setValue(name); }
    async clientCity(city) { await Var.clientCityInput.setValue(city); }
    async clientState(state) { await Var.clientStateInput.setValue(state); }
    async clientZip(zip) { await Var.clientZipInput.setValue(zip); }
    async clientAddress(address) { await Var.clientAddressInput.setValue(address); }
    async clientAddress2(address2) { await Var.clientAddress2Input.setValue(address2); }
    async clientURL(url) { await Var.clientURLInput.setValue(url); }
    async errorMessage() { try { await Var.error.isDisplayed(); return true; } catch { return false; } }
    async PhoneNumInput1(num) { await Var.clientPhoneNumInput1.setValue(num); }
    async addPhone() { await Var.addPhoneBtn.click(); }
    async removePhone1() { await Var.removePhoneBtn1.click(); }
    async removePhone2() { await Var.removePhoneBtn2.click(); }
    async PhoneNumInput2(num) { await Var.ClientPhoneNumInput2.setValue(num); }
    async PhoneNumInput3(num) { await Var.clientPhoneNumInput3.setValue(num); }
    async clientPhoneDropdownSelect1() { await Var.clientPhoneDropdown1.click(); await Var.clientPhoneDropdownOption1.click(); }
    async clientPhoneDropdownSelect2() { await Var.clientPhoneDropdown2.click(); await Var.clientPhoneDropdownOption2.click(); }
    async clientPhoneDropdownSelect3() { await Var.clientPhoneDropdown3.click(); await Var.clientPhoneDropdownOption3.click(); }
    async confirmClientMessage() { await  (Var.clientConfirmation.waitForDisplayed({ timeout: 5000 })) }


    async createClient() { await Var.bttnCreateClient.click(); await Var.clientBackdrop.waitForDisplayed({ reverse: true, timeout: 5000 }); }
    openCaseWork () {
        return super.openCaseWork('clients');
    }


    

}
    export default new ClientWindow();