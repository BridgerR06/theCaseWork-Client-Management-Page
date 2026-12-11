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
it('Client Management, Selecting Clients', async () => {
    await SelectButton.selectRandClient()
    await SelectButton.oneCheckmarkShows()
   
}) 
it('Client Management, Selecting Multiple Clients', async () => {
 await SelectButton.selectRandClient()
 await SelectButton.selectRandClient()
 await SelectButton.selectRandClient()
    expect(await SelectButton.multipleCheckmarksShow()).toBe(3);



})
it('Client Management, Selecting All Clients', async () => {
 await SelectButton.selectAllClients()
expect (await SelectButton.allClientsSelected()).toBe(true);
})
})