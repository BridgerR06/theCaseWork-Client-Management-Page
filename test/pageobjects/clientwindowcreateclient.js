import { $ } from '@wdio/globals'
import Basic from './Basic.js';
import Var from './var.js';
import ClientWindow from './clientwindow.js';

class CreateClient extends Basic {
 async clientCity(city) { await Var.clientCityInput.setValue(city); }
    async clientState(state) { await Var.clientStateInput.setValue(state); }
    async clientZip(zip) { await Var.clientZipInput.setValue(zip); }
    async clientAddress(address) { await Var.clientAddressInput.setValue(address); }
    async clientAddress2(address2) { await Var.clientAddress2Input.setValue(address2); }
    async clientURL(url) { await Var.clientURLInput.setValue(url); }
    async isCreateClientEnabled() {return await Var.bttnCreateClient.isEnabled();}
    async createClient() { await Var.bttnCreateClient.click(); await Var.clientBackdrop.waitForDisplayed({ reverse: true, timeout: 5000 }); }
async confirmClientMessage() { await  (Var.clientConfirmation.waitForDisplayed({ timeout: 5000 })) }



}

export default new CreateClient();