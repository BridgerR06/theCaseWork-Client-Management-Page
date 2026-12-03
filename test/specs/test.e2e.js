import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import ClientWindowPage from '../pageobjects/clientwindow.page.js'
import SortButtonPage from '../pageobjects/sortbutton.page.js'
import SelectPage from '../pageobjects/select.page.js'

describe('theCaseWork Client Management', () => {
    it('theCaseWork Logging In, Selecting Client Page', async () => {
       await LoginPage.open()
       await LoginPage.login(process.env.TEST_USERNAME, process.env.TEST_PASSWORD)
    await expect (LoginPage.btnLogout.waitForDisplayed({ timeout: 10000 }))
    })
    it('Client Creation Window Pop Up', async () => {
        await ClientWindowPage.open()
        await ClientWindowPage.clickButton1()
        await ClientWindowPage.clickButton2()
        await ClientWindowPage.isCreateClientEnabled()
        await expect (ClientWindowPage.btnCreateClientForm.waitForDisplayed({ timeout: 5000 }))
        await expect (ClientWindowPage.clientCard.waitForDisplayed({ timeout: 5000 }))
        expect (await ClientWindowPage.isCreateClientEnabled()).toBe(false);
        await ClientWindowPage.cancelClientCreation()
        expect (await ClientWindowPage.clientWindow.isDisplayed()).toBe(false);
   
        
    })
})

