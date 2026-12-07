import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import ClientWindowPage from '../pageobjects/clientwindow.page.js'
import SortButtonPage from '../pageobjects/sortbutton.page.js'
import SelectPage from '../pageobjects/select.page.js'
import VarPage from '../pageobjects/var.page.js'

describe('theCaseWork Client Management', () => {
    it('theCaseWork Logging In, Selecting Client Page', async () => {
       await LoginPage.open()
       await LoginPage.login(process.env.TEST_USERNAME, process.env.TEST_PASSWORD)
    await expect (VarPage.btnLogout.waitForDisplayed({ timeout: 10000 }))
    })
    it('Client Creation Window Pop Up', async () => {
        await ClientWindowPage.open()
        await ClientWindowPage.clickButton1()
        await ClientWindowPage.clickButton2()
        await ClientWindowPage.isCreateClientEnabled()
        await expect (VarPage.btnCreateClientForm.waitForDisplayed({ timeout: 5000 }))
        await expect (VarPage.clientCard.waitForDisplayed({ timeout: 5000 }))
        expect (await ClientWindowPage.isCreateClientEnabled()).toBe(false);
        await ClientWindowPage.cancelClientCreation()
        expect (await VarPage.clientWindow.isDisplayed()).toBe(false);
        await ClientWindowPage.clickButton2()
    })
    it('Client Creation Window Pop Up, Required Input Fields', async () => {
        await ClientWindowPage.nameClient('')
         expect (await ClientWindowPage.isCreateClientEnabled()).toBe(false);
         await ClientWindowPage.nameClient('E-Test Client 6')
       expect (await ClientWindowPage.isCreateClientEnabled()).toBe(true);
    })
    it('Client Creation Window Pop Up, Remaining Input Fields', async () => {
        await ClientWindowPage.clientCityNeg('Test City123')
        expect (await ClientWindowPage.errorMessage()).toBe(true);
        await ClientWindowPage.clientCityPos('Test City')
        await ClientWindowPage.clientStateNeg('Test State123')
        expect (await ClientWindowPage.errorMessage()).toBe(true);
        await ClientWindowPage.clientStatePos('Test State')
        await ClientWindowPage.clientZipNeg('1234$%^&')
        expect (await ClientWindowPage.errorMessage()).toBe(true);
        await ClientWindowPage.clientAddress('Test Address 123')
        await ClientWindowPage.clientAddress2('Test Address 2 123')
        await ClientWindowPage.clientZipPos('abc1234567')
        await ClientWindowPage.clientURL('https://testclient.com')
        expect (await ClientWindowPage.errorMessage()).toHaveText('');
    })
    it('Client Creation Window Pop Up, Phone Number Input Fields', async () => {
        for (let i = 0; i < 2; i++) {
            await ClientWindowPage.PhoneNumInput1Neg('abc1234567890')
            expect (await ClientWindowPage.errorMessage()).toBe(true);
            await ClientWindowPage.PhoneNumInput1Pos('1234567890')
            await ClientWindowPage.addPhone()
            await ClientWindowPage.PhoneNumInput2Neg('abc1234567890')
            expect (await ClientWindowPage.errorMessage()).toBe(true);
            await ClientWindowPage.PhoneNumInput2Pos('1234567890')
            await ClientWindowPage.addPhone()
            await ClientWindowPage.PhoneNumInput3Neg('abc1234567890')
            expect (await ClientWindowPage.errorMessage()).toBe(true);
            await ClientWindowPage.PhoneNumInput3Pos('1234567890')
            if (i == 0) {
                await ClientWindowPage.removePhone2()
                await ClientWindowPage.removePhone1()}
            if (1== 1) {
               await ClientWindowPage.clientPhoneDropdownSelect1()
               await ClientWindowPage.PhoneNumInput1Neg('abc1234567890')
               await ClientWindowPage.clickButton3()
               expect (await ClientWindowPage.errorMessage()).toBe(true);
               await ClientWindowPage.PhoneNumInput1Pos('(1)1234567890')
               await ClientWindowPage.addPhone()
               await ClientWindowPage.clientPhoneDropdownSelect2()
               await ClientWindowPage.PhoneNumInput2Neg('avc1234567890')
               await ClientWindowPage.clickButton3()
               expect (await ClientWindowPage.errorMessage()).toBe(true);
               await ClientWindowPage.PhoneNumInput2Pos('123-456-7890')
               await ClientWindowPage.addPhone()
               await ClientWindowPage.clientPhoneDropdownSelect3()
                await ClientWindowPage.PhoneNumInput3Neg('abc1234567890')
                await ClientWindowPage.clickButton3()
               expect (await ClientWindowPage.errorMessage()).toBe(true);
                await ClientWindowPage.PhoneNumInput3Pos('(1)123-456-7890')
                break;}}
        await ClientWindowPage.createClient()
        await ClientWindowPage.confirmClientMessage();})


        it('Client Management, Sorting Client List, and Searching', async () => {
    await SortButtonPage.sortByNameAsc()
    const namesAsc = await SortButtonPage.getChosenNames(VarPage.nameAsc)
    expect(namesAsc).toHaveLength(VarPage.nameAsc.length)
    expect(namesAsc).toEqual(VarPage.nameAsc)

    await SortButtonPage.sortByNameDesc()
    const namesDesc = await SortButtonPage.getChosenNames(VarPage.nameDsc)
    expect(namesDesc).toHaveLength(VarPage.nameDsc.length)
    expect(namesDesc).toEqual(VarPage.nameDsc)

    await SortButtonPage.sortByCaseCountAsc()
    const countsAsc = await SortButtonPage.getCaseCounts()
    expect(countsAsc.length).toBeGreaterThan(0)
    expect(countsAsc).toEqual([...countsAsc].sort((a, b) => a - b))

    await SortButtonPage.sortByCaseCountDesc()
    const countsDesc = await SortButtonPage.getCaseCounts()
    expect(countsDesc).toEqual([...countsDesc].sort((a, b) => b - a))

    await SortButtonPage.searchClient('BR')
    const searchResults = await SortButtonPage.getNames()
    expect(searchResults.length).toBeGreaterThan(0)
    expect(searchResults.every(name => name.includes('BR'))).toBe(true)
    
    
})
    
})
