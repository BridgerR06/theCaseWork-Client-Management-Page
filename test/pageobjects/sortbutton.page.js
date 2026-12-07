import { $ } from '@wdio/globals'
import Page from './page.js';
import VarPage from './var.page.js';
class SortButtonPage extends Page {
async sortByNameAsc() {await VarPage.sortByName.click();await VarPage.upArrow.waitForExist(1000);}
async sortByNameDesc() {await VarPage.sortByName.click();await VarPage.downArrow.waitForExist(1000);}
async sortByAddressAsc() {await VarPage.sortByAddress.click();await VarPage.upArrow.waitForExist(1000);}
async sortByAddressDesc() {await VarPage.sortByAddress.click();await VarPage.downArrow.waitForExist(1000);}
async sortByCaseCountAsc() {await VarPage.sortByCaseCount.click();await VarPage.upArrow.waitForExist(1000);}
async sortByCaseCountDesc() {await VarPage.sortByCaseCount.click();await VarPage.downArrow.waitForExist (1000);}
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
async searchClient (client){(await VarPage.searchBar).setValue(client); await browser.waitUntil(async () =>
    (await this.getRows()).every(r => r.join(' ').toLowerCase().includes(client.toLowerCase()))
  , { timeoutMsg: 'list never filtered' });
}};

export default new SortButtonPage();