import { browser, expect } from '@wdio/globals'
import Login from '../pageobjects/caseworklogin.js'
import ClientWindow from '../pageobjects/clientwindow.js'
import SortButton from '../pageobjects/sortbutton.js'
import Var from '../pageobjects/var.js'
import SelectButton from '../pageobjects/selecting.js'
import ClientCreation from '../pageobjects/clientwindowcreateclient.js'
import NegativeInputs from '../pageobjects/clientpopupnegativeinputs.js'
import PhoneNumber from '../pageobjects/clientpopupphonenumbers.js'

describe('theCaseWork Client Selecting', () => {
    before('theCaseWorkLoggingIn',async () =>{
        await Login.openCaseWork()
           await Login.loginBridgersUser(process.env.TEST_USERNAME, process.env.TEST_PASSWORD)
            await expect (Var.btnLogout.toBeDisplayed({ timeout: 10000 }))
    
        })
        beforeEach('theCaseWork Logging In, Selecting Client Page', async () => {
           await ClientWindow.openCaseWork()
            await expect (Var.btnLogout.toBeDisplayed({ timeout: 10000 }))
        });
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