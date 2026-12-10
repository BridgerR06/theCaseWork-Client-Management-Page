import{ browser, expect } from '@wdio/globals'
import Login from '../pageobjects/caseworklogin.js'
import ClientWindow from '../pageobjects/clientwindow.js'
import SortButton from '../pageobjects/sortbutton.js'
import Var from '../pageobjects/var.js'
import SelectButton from '../pageobjects/selecting.js'

describe('theCaseWork Client Selecting', () => {
it('Cliene Management, Selecting Clients', async () => {

    await SelectButton.selectClient1()
    await SelectButton.oneCheckmarkShows()
    await SelectButton.selectClient2()
    await SelectButton.selectClient3()
    await SelectButton.selectClient4()
    expect(await SelectButton.multipleCheckmarksShow()).toBe(4);
    await SelectButton.selectAllClients()
    expect (await SelectButton.allClientsSelected()).toBe(true);
}) 






})