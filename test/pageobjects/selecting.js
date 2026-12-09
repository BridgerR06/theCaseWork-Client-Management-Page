import { $ } from '@wdio/globals'
import Basic from './Basic.js';
import Var from './var.js';
class SelectButton {

async selectClient1 () {await Var.client1.click()}
async selectClient2 () {await Var.client2.click()}
async selectClient3 () {await Var.client3.click()}
async selectClient4 () {await Var.client4.click()}
async oneCheckmarkShows () {await Var.showCheck.isExisting()}
async multipleCheckmarksShow () {return await Var.showChecks.length}
async selectAllClients (){(await Var.selectAll).click()}
async allClientsSelected (){return await Var.allSelected.isExisting()}











}
export default new SelectButton();