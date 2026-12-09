import { browser, expect } from '@wdio/globals'
import Login from '../pageobjects/caseworklogin.js'
import ClientWindow from '../pageobjects/clientwindow.js'
import SortButton from '../pageobjects/sortbutton.js'
import Var from '../pageobjects/var.js'
import SelectButton from '../pageobjects/selecting.js'

describe('theCaseWork Client Management', () => {
    it('theCaseWork Logging In, Selecting Client Page', async () => {
       await Login.openCaseWork()
       await Login.loginBridgersUser(process.env.TEST_USERNAME, process.env.TEST_PASSWORD)
    await expect (Var.btnLogout.waitForDisplayed({ timeout: 10000 }))
    })
    it('Client Creation Window Pop Up', async () => {
        await ClientWindow.openCaseWork()
        await ClientWindow.clickClientPage()
        await ClientWindow.clickCreate()
        await ClientWindow.isCreateClientEnabled()
        await expect (Var.btnCreateClientForm.waitForDisplayed({ timeout: 5000 }))
        await expect (Var.clientCard.waitForDisplayed({ timeout: 5000 }))
        expect (await ClientWindow.isCreateClientEnabled()).toBe(false);
        await ClientWindow.cancelClientCreation()
        expect (await Var.clientPopUp.isDisplayed()).toBe(false);
        await ClientWindow.clickCreate()
    })
    it('Client Creation Window Pop Up, Required Input Fields', async () => {
        await ClientWindow.nameClient('')
         expect (await ClientWindow.isCreateClientEnabled()).toBe(false);
         await ClientWindow.nameClient('E-Test Client 6')
       expect (await ClientWindow.isCreateClientEnabled()).toBe(true);
    })
    it('Client Creation Window Pop Up, Remaining Input Fields', async () => {
        await ClientWindow.clientCity('Test City123')
        expect (await ClientWindow.errorMessage()).toBe(true);
        await ClientWindow.clientCity('Test City')
        await ClientWindow.clientState('Test State123')
        expect (await ClientWindow.errorMessage()).toBe(true);
        await ClientWindow.clientState('Test State')
        await ClientWindow.clientZip('1234$%^&')
        expect (await ClientWindow.errorMessage()).toBe(true);
        await ClientWindow.clientAddress('Test Address 123')
        await ClientWindow.clientAddress2('Test Address 2 123')
        await ClientWindow.clientZip('abc1234567')
        await ClientWindow.clientURL('https://testclient.com')
        expect (await ClientWindow.errorMessage()).toHaveText('');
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