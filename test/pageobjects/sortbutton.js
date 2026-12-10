import { browser, expect } from '@wdio/globals'
import Login from '../pageobjects/caseworklogin.js'
import Basic from './basic.js'
import ClientWindow from '../pageobjects/clientwindow.js'
import Var from '../pageobjects/var.js'
import SelectButton from '../pageobjects/selecting.js'
import ClientCreation from '../pageobjects/clientwindowcreateclient.js'
import NegativeInputs from '../pageobjects/clientpopupnegativeinputs.js'
import PhoneNumber from '../pageobjects/clientpopupphonenumbers.js'

class SortButton{
async sortByNameAsc() {await Var.sortByName.click();await Var.upArrow.waitForExist(1000);}
async sortByNameDesc() {await Var.sortByName.click();await Var.downArrow.waitForExist(1000);}
async sortByAddressAsc() {await Var.sortByAddress.click();await Var.upArrow.waitForExist(1000);}
async sortByAddressDesc() {await Var.sortByAddress.click();await Var.downArrow.waitForExist(1000);}
async sortByCaseCountAsc() {await Var.sortByCaseCount.click();await Var.upArrow.waitForExist(1000);}
async sortByCaseCountDesc() {await Var.sortByCaseCount.click();await Var.downArrow.waitForExist (1000);}
async getRows() {
  return browser.execute(() =>
    [...document.querySelectorAll('[role="row"]')].slice(1).map(row =>
      [...row.querySelectorAll('[role="gridcell"]')].map(cell => cell.innerText)
    )
  );}
async getClients() {const rows = await this.getRows();return rows.map(r => ({name: r[1].split('\n').pop(),cases: Number(r[3]),}));}
async getNames() {return (await this.getClients()).map(c => c.name);}
async getCaseCounts() {return (await this.getClients()).map(c => c.cases);}
async getChosenNames(expected) {const names = await this.getNames();return names.filter(n => expected.includes(n));}
async clearSearch (){(await Var.clearSearchBar).click();await expect(Var.searchBar).toHaveValue('');}
async searchClient (client) {await Var.searchBar.setValue(client);await browser.waitUntil(async () =>(await this.getRows()).every(r => r.join(' ').toLowerCase().includes(client.toLowerCase())));}

};

export default new SortButton();