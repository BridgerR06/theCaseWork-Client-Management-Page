import { $ } from '@wdio/globals'
import Page from './page.js';

class ClientWindowPage extends Page {
    get btnSubmit () {
        return $('[data-testid="vert-nav-clients-parties"]');
    }

}
    export default new ClientWindowPage();