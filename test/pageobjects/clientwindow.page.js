import { $ } from '@wdio/globals'
import Page from './page.js';

class ClientWindowPage extends Page {
    get btnPageSelect () {
        return $('[data-testid="vert-nav-clients-parties"]');
    }
    async clickButton1() {
        await this.btnPageSelect.click();
    }
}
    export default new ClientWindowPage();