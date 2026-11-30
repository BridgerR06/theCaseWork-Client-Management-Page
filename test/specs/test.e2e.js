import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import ClientWindowPage from '../pageobjects/clientwindow.page.js'
import SortButtonPage from '../pageobjects/sortbutton.page.js'
import SelectPage from '../pageobjects/select.page.js'

describe('theCaseWork Client Management', () => {
    it('Full Coverage of the Client Management Page', async () => {
       await LoginPage.open()
       await LoginPage.login(process.env.TEST_USERNAME, process.env.TEST_PASSWORD)

       await ClientWindowPage.btnSubmit.click()
    
    

    })
})

