import { $ } from '@wdio/globals'
import Basic from './Basic.js';
import Var from './var.js';
class SelectButton {

async selectClient1 () {await Var.selectClient1.waitForEnabled();this.selectClient1.click();await expect (this.selectClient1).toHaveAttribute('aria-selecte','true' )}
async checkmarkShows () {(await Var.showCheck).isDisplayed}











}
export default new SelectButton();