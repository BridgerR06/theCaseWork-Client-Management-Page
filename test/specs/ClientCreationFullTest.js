import { browser, expect } from '@wdio/globals'

import Login from '../pageobjects/caseworklogin.js'
import ClientWindow from '../pageobjects/clientwindow.js'
import SortButton from '../pageobjects/sortbutton.js'
import Var from '../pageobjects/var.js'
import SelectButton from '../pageobjects/selecting.js'
import ClientCreation from '../pageobjects/clientwindowcreateclient.js'
import NegativeInputs from '../pageobjects/clientpopupnegativeinputs.js'
import PhoneNumber from '../pageobjects/clientpopupphonenumbers.js'

describe('theCaseWork Client Management', () => {
    before('theCaseWorkLoggingIn',async ( )=>{
    await Login.openCaseWork()
       await Login.loginBridgersUser(process.env.TEST_USERNAME, process.env.TEST_PASSWORD)
        await expect (Var.btnLogout.toBeDisplayed({ wait: 10000 }))

    })
    beforeEach('theCaseWork Logging In, Selecting Client Page', async () => {
       await ClientWindow.openCaseWork()
        await expect (Var.btnLogout.toBeDisplayed({ wait: 10000 }))
        await ClientWindow.clickClientPage()
        await ClientWindow.clickCreate()
    })
    it('Client Creation Window Pop Up', async () => {
        await expect (Var.btnCreateClientForm.toBeDisplayed({ wait: 5000 }))
        await expect (Var.clientCard.toBeDisplayed({ wait: 5000 }))
        expect (await ClientWindow.isCreateClientEnabled()).toBe(false);
        await ClientWindow.cancelClientCreation()
        expect (await Var.clientPopUp.isDisplayed()).toBe(false);
        await ClientWindow.clickCreate()
    })
    it('Client Creation Window Pop Up, Required Input Fields', async () => {
        await ClientWindow.nameClient('')
         expect (await ClientWindow.isCreateClientEnabled()).toBe(false);
         await ClientWindow.nameClient(Var.clientName)
       expect (await ClientWindow.isCreateClientEnabled()).toBe(true);
    })
    it('Client Creation Window Pop Up, Create Client', async () => {
        await ClientWindow.nameClient(Var.clientName)
        await ClientCreation.clientCity('Test City')
        await ClientCreation.clientState('Test State')
        await ClientCreation.clientAddress('Test Address 123')
        await ClientCreation.clientAddress2('Test Address 2 123')
        await ClientCreation.clientZip('abc1234567')
        await ClientCreation.clientURL('https://testclient.com')
        expect (await NegativeInputs.errorMessage()).toBe(false);
        await ClientWindow.createClient();
    })
    it('Client Creation Window Pop Up, Negative Input Testing',async ()=> {
        await ClientWindow.nameClient(Var.clientName);
        await NegativeInputs.clientBadCity('Test City 123');
        expect (await NegativeInputs.errorMessage()).toBe(true);
        expect (await ClientWindow.isCreateClientEnabled()).toBe(false);
        await NegativeInputs.clientBadCity(Var.validInput)
        expect (await ClientWindow.isCreateClientEnabled()).toBe(true);
        await NegativeInputs.clientBadState('Test State 123');
        expect (await NegativeInputs.errorMessage()).toBe(true);
        expect (await ClientWindow.isCreateClientEnabled()).toBe(false);
        await NegativeInputs.clientBadState(Var.validInput);
        expect (await ClientWindow.isCreateClientEnabled()).toBe(true);
        await NegativeInputs.clientBadZip('@abc123456');
        expect (await NegativeInputs.errorMessage()).toBe(true);
        expect (await ClientWindow.isCreateClientEnabled()).toBe(false);
        await NegativeInputs.clientBadZip(Var.validInput);
        expect (await ClientWindow.isCreateClientEnabled()).toBe(true);
        


    })
    it('Client Creation Window Pop Up, Phone Number Input Fields', async () => {
        for (let i = 0; i < 2; i++) {
            await ClientWindow.PhoneNumInput('abc1234567890')
            expect (await ClientWindow.errorMessage()).toBe(true);
            await ClientWindow.PhoneNumInput('1234567890')
            await ClientWindow.addPhone()
            await ClientWindow.PhoneNumInput2('abc1234567890')
            expect (await ClientWindow.errorMessage()).toBe(true);
            await ClientWindow.PhoneNumInput2('1234567890')
            await ClientWindow.addPhone()
            await ClientWindow.PhoneNumInput3('abc1234567890')
            expect (await ClientWindow.errorMessage()).toBe(true);
            await ClientWindow.PhoneNumInput3('1234567890')
            if (i == 0) {
                await ClientWindow.removePhone2()
                await ClientWindow.removePhone1()}
            if (1== 1) {
               await ClientWindow.clientPhoneDropdownSelect1()
               await ClientWindow.PhoneNumInput('abc1234567890')
               await ClientWindow.clickOffInput()
               expect (await ClientWindow.errorMessage()).toBe(true);
               await ClientWindow.PhoneNumInput('(1)1234567890')
               await ClientWindow.addPhone()
               await ClientWindow.clientPhoneDropdownSelect2()
               await ClientWindow.PhoneNumInput2('avc1234567890')
               await ClientWindow.clickOffInput()
               expect (await ClientWindow.errorMessage()).toBe(true);
               await ClientWindow.PhoneNumInput2('123-456-7890')
               await ClientWindow.addPhone()
               await ClientWindow.clientPhoneDropdownSelect3()
                await ClientWindow.PhoneNumInput3('abc1234567890')
                await ClientWindow.clickOffInput()
               expect (await ClientWindow.errorMessage()).toBe(true);
                await ClientWindow.PhoneNumInput3('(1)123-456-7890')
                break;}}
        await ClientWindow.createClient()
        await ClientWindow.confirmClientMessage();})


        


    
})