import { $ } from '@wdio/globals'
import Basic from './Basic.js';


class Var {
//Client Window Objects
get error() { return $('[role="alert"]'); }
get btnPageSelect () {return $('[data-testid="vert-nav-clients-parties"]'); }
get btnCreateClientForm() {return $('[data-testid="parties-create-button"]'); }
get clientCard () {return $('.___1p349v6'); }
get bttnCreateClient() {return $('[data-testid="party-dialog-create-button"]'); }
get cancelBtn () {return $('[data-testid="party-dialog-cancel-button"]'); }
get clientPopUp () {return $('.fui-DialogContent'); }
get clientBackdrop () {return $('.fui-DialogSurface'); }
get clientNameInput () {return $('[data-testid="party-dialog-name-input"]'); }
get clientCityInput () {return $('[data-testid="party-dialog-city-input"]'); }
get clientStateInput () {return $('[data-testid="party-dialog-state-input"]'); }
get clientZipInput () {return $('[data-testid="party-dialog-zip-input"]'); }
get clientAddressInput () {return $('[data-testid="party-dialog-address1-input"]'); }
get clientAddress2Input () {return $('[data-testid="party-dialog-address2-input"]'); }
get clientURLInput () {return $('[data-testid="party-dialog-url-input"]'); }
get clientPhoneNumInput1 () {return $('[data-testid="phone-panel-number-input-0"]'); }
get ClientPhoneNumInput2 () {return $('[data-testid="phone-panel-number-input-1"]'); }
get clientPhoneNumInput3 () {return $('[data-testid="phone-panel-number-input-2"]'); }
get clientPhoneDropdown1 () {return $('[data-testid="phone-panel-type-combobox-0"]'); }
get clientPhoneDropdown2 () {return $('[data-testid="phone-panel-type-combobox-1"]'); }
get clientPhoneDropdown3 () {return $('[data-testid="phone-panel-type-combobox-2"]'); }
get clientPhoneDropdownBlank () {return $('=Select Type'); }
get clientPhoneDropdownOption1 () {return $('=Cell'); }
get clientPhoneDropdownOption2 () {return $('=Office'); }
get clientPhoneDropdownOption3 () {return $('=Other'); }
get addPhoneBtn () {return $('[data-testid="link-button-Add Phone"]');}
get removePhoneBtn1 () {return $('[data-testid="phone-panel-remove-button-1"]');}
get removePhoneBtn2 () {return $('[data-testid="phone-panel-remove-button-2"]');}
    //Login Objects
get inputUsername () {return $('input[name="username"]');}
get inputPassword () {return $('input[name="password"]');}
get btnSubmit () {return $('[data-testid="login-submit"]');}
get btnLogout () {return $('[data-testid="menu-logout-button"]');}

//Sort Button Objects
get clientConfirmation () {return $('.fui-ToastBody');}
get sortByName () {return $('div[role="button"]*=Name');}
get sortByAddress () {return $('div[role="button"]*=Address');}
get sortByCaseCount () {return $('div[role="button"]*=Case Count');}
get header () {return $('.fui-TableHeaderRow');}
get upArrow () {return $('path[d*="M3.13"]');}
get downArrow () {return $('path[d*="M16.87"]');}
get searchBar () {return $('[data-testid="search-input"]');}
nameAsc = ['123','ale','asdf','bob','BR Project Testing','BR Test 2', 'BR Test 3', 'BR Test 4','Case']
nameDsc = ['wwee','Wright LLP','TEST - Placeholder Client','Rodney','Oops All Berries Captain Crunch','Nickelback','My neighbor Paul who I hate','MTEC 26 Fall Class']
casesAsc =['Fancy Pancy Co','Grand Ole Ops','ale','123','wwee','Rodney','Event Client','bob']
casesDsc =['MTEC 26 Fall Class','TEST - Placeholder Client','BR Project Testing','Nickelback','BR Test 2', 'Oops All Berries Captain Crunch','My neighbor Paul who I hate','Frodo Baggins','Wright LLP']
// Selecting Objetcs
get selectClient1 () {$('//div[@aria-selected="true"][@role="gridcell"]/following-sibling::div//span[@title="ale"]')}
get selectClient2 () {$('//div[@aria-selected="true"][@role="gridcell"]/following-sibling::div//span[@title="123"]')}
get selectClient3 () {$('//div[@aria-selected="true"][@role="gridcell"]/following-sibling::div//span[@title="Nickelback"]')}
get selectClient4 () {$('//div[@aria-selected="true"][@role="gridcell"]/following-sibling::div//span[@title="wwee"]')}
get selectAll () {return $('input[aria-label="Select all rows"]')}
get showCheck() {
    return $('[id*="checkbox"][aria-selected="true"]');
}
get allSelected () {return $('#checkbox-rd5[aria-hidden="false"]');}















}

export default new Var();