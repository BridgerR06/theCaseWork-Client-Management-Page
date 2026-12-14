import { browser, expect } from '@wdio/globals'

import Login from '../pageobjects/caseworklogin.js'
import ClientWindow from '../pageobjects/clientwindow.js'
import SortButton from '../pageobjects/sortbutton.js'
import Var from '../pageobjects/var.js'
import SelectButton from '../pageobjects/selecting.js'
import ClientCreation from '../pageobjects/clientwindowcreateclient.js'
import NegativeInputs from '../pageobjects/clientpopupnegativeinputs.js'
import PhoneNumber from '../pageobjects/clientpopupphonenumbers.js'
import clientwindow from '../pageobjects/clientwindow.js'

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
        await NegativeInputs.errorMessageFalse()
        await ClientWindow.createClient();
        await ClientCreation.confirmClientMessage()
    })
    it('Client Creation Window Pop Up, Negative Input Testing',async ()=> {
        await ClientWindow.nameClient(Var.clientName);
        await NegativeInputs.clientBadCity('Test City 123');
        await NegativeInputs.errorMessageTrue()
        expect (await ClientWindow.isCreateClientEnabled()).toBe(false);
        await NegativeInputs.clientBadCity(Var.validInput)
        await NegativeInputs.errorMessageFalse()
        expect (await ClientWindow.isCreateClientEnabled()).toBe(true);
        await NegativeInputs.clientBadState('Test1');
        await NegativeInputs.errorMessageTrue()
        expect (await ClientWindow.isCreateClientEnabled()).toBe(false);
        await NegativeInputs.clientBadState(Var.validInput);
        await NegativeInputs.errorMessageFalse()
        expect (await ClientWindow.isCreateClientEnabled()).toBe(true);
        await NegativeInputs.clientBadZip('@abc123456');
        await NegativeInputs.errorMessageTrue()
        expect (await ClientWindow.isCreateClientEnabled()).toBe(false);
        await NegativeInputs.clientBadZip(Var.validInput);
        await NegativeInputs.errorMessageFalse()
        expect (await ClientWindow.isCreateClientEnabled()).toBe(true);
        


    })
    it('Client Creation Window Pop Up, Phone Number Input Fields, Positive', async () => {
            await ClientWindow.nameClient(Var.clientName)
            await PhoneNumber.PhoneNumInput1(Var.validPhone)
            await NegativeInputs.errorMessageFalse()
            await PhoneNumber.addPhone()
            await PhoneNumber.PhoneNumInput2(Var.validPhone)
            await NegativeInputs.errorMessageFalse()
            await PhoneNumber.addPhone()
            await PhoneNumber.PhoneNumInput3(Var.validPhone)
            await NegativeInputs.errorMessageFalse()
            expect (await ClientWindow.isCreateClientEnabled()).toBe(true)
        })
        it('Client-Creation Pop Up, Phone Numbers, Negative Input and Drop Down 1', async () => { 
            await ClientWindow.nameClient(Var.clientName)
            await PhoneNumber.clientPhoneDropdownSelect1()
            await PhoneNumber.PhoneNumInput1(Var.invalidPhone)
            await ClientWindow.clickOffInput()
            await NegativeInputs.errorMessageTrue()
            expect (await ClientWindow.isCreateClientEnabled()).toBe(false)
            await PhoneNumber.PhoneNumInput1(Var.validPhone)
            expect (await ClientWindow.isCreateClientEnabled()).toBe(true)
            })
             it('Client-Creation Pop Up, Phone Numbers, Negative Input and Drop Down 2', async () => { 
            await PhoneNumber.addPhone()
            await ClientWindow.nameClient(Var.clientName)
            await PhoneNumber.clientPhoneDropdownSelect2()
            await PhoneNumber.PhoneNumInput2(Var.invalidPhone)
            await ClientWindow.clickOffInput()
            await NegativeInputs.errorMessageTrue()
            expect (await ClientWindow.isCreateClientEnabled()).toBe(false)
            await PhoneNumber.PhoneNumInput2(Var.validPhone)
            expect (await ClientWindow.isCreateClientEnabled()).toBe(true)
            })
             it('Client-Creation Pop Up, Phone Numbers, Negative Input and Drop Down 3', async () => { 
            
            await PhoneNumber.addPhone()
            await PhoneNumber.addPhone()
            await ClientWindow.nameClient(Var.clientName)
            await PhoneNumber.clientPhoneDropdownSelect3()
            await PhoneNumber.PhoneNumInput3(Var.invalidPhone)
            await ClientWindow.clickOffInput()
            await NegativeInputs.errorMessageTrue()
            expect (await ClientWindow.isCreateClientEnabled()).toBe(false)
            await PhoneNumber.PhoneNumInput3(Var.validPhone)
            expect (await ClientWindow.isCreateClientEnabled()).toBe(true)
            })
    
})
