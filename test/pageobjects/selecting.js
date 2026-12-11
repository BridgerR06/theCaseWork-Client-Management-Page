import { browser, expect } from '@wdio/globals'
import Basic from './basic.js'
import Login from '../pageobjects/caseworklogin.js'
import ClientWindow from '../pageobjects/clientwindow.js'
import SortButton from '../pageobjects/sortbutton.js'
import Var from '../pageobjects/var.js'
import ClientCreation from '../pageobjects/clientwindowcreateclient.js'
import NegativeInputs from '../pageobjects/clientpopupnegativeinputs.js'
import PhoneNumber from '../pageobjects/clientpopupphonenumbers.js'

class SelectButton {

async selectRandClient () {const checkboxes = await Var.clients;
    const randomClient = checkboxes[Math.floor(Math.random()* checkboxes.length)]
    await randomClient.click()
}
async oneCheckmarkShows () {await Var.showCheck.isExisting()}
async multipleCheckmarksShow () {return await Var.showChecks.length}
async selectAllClients (){await Var.selectAll.waitForExist({timeout: 5000}); (await Var.selectAll.click())}
async allClientsSelected (){return await Var.allSelected.isExisting()}











}
export default new SelectButton();