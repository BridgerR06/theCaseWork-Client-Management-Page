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
        await ClientWindow.nameClient(Var.blankInput)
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
        expect (await NegativeInputs.errorMessage()).toHaveText('');
        await ClientWindow.createClient();
    })
    it('Client Creation Window Pop Up, Negative Input Testing',async ()=> {
        await NegativeInputs.clientBadCity();
        


    })
    it('Client Creation Window Pop Up, Phone Number Input Fields', async () => {
        for (let i = 0; i < 2; i++) {
            await ClientWindow.PhoneNumInput1('abc1234567890')
            expect (await ClientWindow.errorMessage()).toBe(true);
            await ClientWindow.PhoneNumInput1('1234567890')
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
               await ClientWindow.PhoneNumInput1('abc1234567890')
               await ClientWindow.clickOffInput()
               expect (await ClientWindow.errorMessage()).toBe(true);
               await ClientWindow.PhoneNumInput1('(1)1234567890')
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


        it('Client Management, Sorting Client List, and Searching', async () => {
    await SortButton.sortByNameAsc()
    const namesAsc = await SortButton.getChosenNames(Var.nameAsc)
    expect(namesAsc).toHaveLength(Var.nameAsc.length)
    expect(namesAsc).toEqual(Var.nameAsc)

    await SortButton.sortByNameDesc()
    const namesDesc = await SortButton.getChosenNames(Var.nameDsc)
    expect(namesDesc).toHaveLength(Var.nameDsc.length)
    expect(namesDesc).toEqual(Var.nameDsc)

    await SortButton.sortByCaseCountAsc()
    const countsAsc = await SortButton.getCaseCounts()
    expect(countsAsc.length).toBeGreaterThan(0)
    expect(countsAsc).toEqual([...countsAsc].sort((a, b) => a - b))

    await SortButton.sortByCaseCountDesc()
    const countsDesc = await SortButton.getCaseCounts()
    expect(countsDesc).toEqual([...countsDesc].sort((a, b) => b - a))

    await SortButton.searchClient('BR')
    const searchResults = await SortButton.getNames()
    expect(searchResults.length).toBeGreaterThan(0)
    expect(searchResults.every(name => name.includes('BR'))).toBe(true)
    await SortButton.clearSearch()
    
    
})


    
})