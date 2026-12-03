import { $ } from '@wdio/globals'
import Page from './page.js';
import VarPage from './var.page.js';

class ClientWindowPage extends Page {
    async clickButton1() { await VarPage.btnPageSelect.click();await VarPage.btnCreateClientForm.waitForDisplayed({ timeout: 5000 }) }
    async clickButton2() { await VarPage.btnCreateClientForm.click();await VarPage.clientCard.waitForDisplayed({ timeout: 3000 }) }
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




    

}
    export default new ClientWindowPage();