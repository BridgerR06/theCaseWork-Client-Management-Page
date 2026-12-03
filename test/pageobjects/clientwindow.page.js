import { $ } from '@wdio/globals'
import Page from './page.js';

class ClientWindowPage extends Page {
    get btnPageSelect () {return $('[data-testid="vert-nav-clients-parties"]'); }
    get btnCreateClientForm() {return $('[data-testid="parties-create-button"]'); }
    get clientCard () {return $('.___1p349v6'); }
    get bttnCreateClient() {return $('[data-testid="party-dialog-create-button"]'); }
    get cancelBtn () {return $('[data-testid="party-dialog-cancel-button"]'); }
    get clientWindow () {return $('.fui-DialogContent'); }
    get clientBackdrop () {return $('.fui-DialogSurface'); }



    async clickButton1() { await this.btnPageSelect.click();await this.btnCreateClientForm.waitForDisplayed({ timeout: 5000 }) }
    async clickButton2() { await this.btnCreateClientForm.click();await this.clientCard.waitForDisplayed({ timeout: 3000 }) }
    async isCreateClientEnabled() {return await this.bttnCreateClient.isEnabled();}
    async cancelClientCreation() { await this.cancelBtn.click(); await this.clientBackdrop.waitForDisplayed({ reverse: true, timeout: 5000 }); }





    

}
    export default new ClientWindowPage();