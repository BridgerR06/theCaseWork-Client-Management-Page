import { browser, expect } from '@wdio/globals'
import Login from '../pageobjects/caseworklogin.js'
import ClientWindow from '../pageobjects/clientwindow.js'
import SortButton from '../pageobjects/sortbutton.js'
import Var from '../pageobjects/var.js'
import SelectButton from '../pageobjects/selecting.js'
import ClientCreation from '../pageobjects/clientwindowcreateclient.js'
import NegativeInputs from '../pageobjects/clientpopupnegativeinputs.js'
import PhoneNumber from '../pageobjects/clientpopupphonenumbers.js'

describe('theCaseWork Client Sorting', () => {
before('theCaseWorkLoggingIn',async () => {
    await Login.openCaseWork()
       await Login.loginBridgersUser(process.env.TEST_USERNAME, process.env.TEST_PASSWORD)
        await expect (Var.btnLogout.toBeDisplayed({ timeout: 10000 }))

    })
    beforeEach('theCaseWork Logging In, Selecting Client Page', async () => {
       await ClientWindow.openCaseWork()
        await expect (Var.btnLogout.toBeDisplayed({ timeout: 10000 }))

    })

it('Client Management, Sorting Client List, Name Ascending', async () => {
    await SortButton.sortByNameAsc()
    const namesAsc = await SortButton.getChosenNames(Var.nameAsc)
    expect(namesAsc).toHaveLength(Var.nameAsc.length)
    expect(namesAsc).toEqual(Var.nameAsc)

})
it('Client Management, Sorting Client List, Name Descending', async () => {

    await SortButton.sortByNameDesc()
    const namesDesc = await SortButton.getChosenNames(Var.nameDsc)
    expect(namesDesc).toHaveLength(Var.nameDsc.length)
    expect(namesDesc).toEqual(Var.nameDsc)

})
it('Client Management, Sorting Client List, Case Count Ascending', async () => {

    await SortButton.sortByCaseCountAsc()
    const countsAsc = await SortButton.getCaseCounts()
    expect(countsAsc.length).toBeGreaterThan(0)
    expect(countsAsc).toEqual([...countsAsc].sort((a, b) => a - b))
})
it('Client Management, Sorting Client List,Case Count Descending', async () => {
    await SortButton.sortByCaseCountDesc()
    const countsDesc = await SortButton.getCaseCounts()
    expect(countsDesc).toEqual([...countsDesc].sort((a, b) => b - a))

})
it('Client Management, Searching Clients', async ()=> {
await SortButton.searchClient('BR')
    const searchResults = await SortButton.getNames()
    expect(searchResults.length).toBeGreaterThan(0)
    expect(searchResults.every(name => name.toLowerCase().includes('br'))).toBe(true)
    await SortButton.clearSearch()
})

})
