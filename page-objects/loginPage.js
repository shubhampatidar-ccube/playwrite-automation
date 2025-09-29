const {test, expect} = require('@playwright/test')
import ApiResponse from '../page-objects/apiResponses'
class LoginPage {
    powerShiftLogo = 'header img.utility-logo'
    signInTitle = 'div.social-program-info-title'
    signInGoogle = 'button:nth-child(1) img'
    signInFacebook = 'button:nth-child(2) img'
    footerUtilityName = 'footer div.utility-name'
    footerUtilityAddress = 'footer span.utility-address'
    footerTermsAndConditions = 'footer div.utility-tos div:nth-child(1)'
    footerPrivacyPolicy = 'div.utility-tos div:nth-child(2)'
    gmailUsername = '#identifierId'
    googleUsernameNext='#identifierNext button'
    googlePassword='#password input'
    googlePasswordNext='#passwordNext button'
    postLoginLogo = 'header img'
    sicmFirstName = '#FIRST_NAME'
    sicmLastName = '#LAST_NAME'
    sicmEmail = '#EMAIL'
    sicmAccoutId='#ACCOUNT_ID'
    sicmZipCode = '#ZIP_CODE'
    mapSearchIcon = '#outlined-name'
    mapSetHomeAddressbtn ='div.maps-box-info-action  button'
    setHomeAddressNextBtn = 'div.action  button'
    sicmAcceptedTermsAndCondition = '#hasAcceptedTermsAndCondition'
    sicmTCconfirmSection = '.confirm-section .identity-checkbox-container'
    sicmSubmit = 'div.confirm-section div.actions button'
    homeAddressSearch = '#outlined-name'
    cpeenrollNowBtn = 'div:nth-child(2) div:nth-child(1) div button'
    mandatoryPermissionTitle = '.permission-content .permission-title:nth-child(1)'
    locationTitle = 'div.permission-content div:nth-child(2) div.title'
    vehicleInfoTitle = 'div.permission-content  div:nth-child(3)  div.title'
    EVChargeInfoTitle = 'div.permission-content div:nth-child(4) div.title'
    odometerTitle = 'div.permission-content div:nth-child(6) div.title'
    optionalPermisionTitle = 'div.permission-content div:nth-child(7)'
    startStopChargingTitle = 'div.permission-content div:nth-child(8) div.title'
    startStopChargeAllowCheckbox = '#hasAccepted-START_STOP_CHARGING'
    permissionContinueBtn = 'div.action button'
    smartCarContinueBtn = '#continue-button'
    smartCarSearch = '#brand-search'
    smartCarBack = '#take-me-back'
    smartCarUsername = '#username'
    smartCardPassword = '#password'
    smartCarSignInBtn = '#sign-in-button'
    smartCarApprovalBtn = '#approval-button'
    evConnectionSuccessMsg = 'div.result div.title'
    evWelComeMsg = 'div.result div.description'
    evStartBtn = 'div.action > button'
    introMsgCard = '#react-joyride-portal div div'
    introSkipBtn = 'div.react-joyride__tooltip button:nth-child(1)'
    settingBtn = 'div.settings button'
    chargePreferencesBtn = 'div:nth-child(2) > button:nth-child(1)'
    vehicleDisconnectBtn = 'div.delete-setting button'
    confirmDisconnect = 'div.action button:nth-child(1)'
    disconnectSuccessMsg = 'div.result > div.title'
    logoutbtn = 'header > div > button'
    logoutConfirm='div.action  button:nth-child(1)'


    async landingPage(page){
        await expect.soft(page.locator(this.powerShiftLogo)).toHaveAttribute('src','https://static.bidgely.com/ev-telematics/powershift-logo.png') //verifiying logo
        await expect(page.locator(this.signInTitle)).toHaveText('Sign in or Sign up using')
        await expect(page.locator(this.signInGoogle)).toBeVisible() //google button assertions
        await expect(page.locator(this.signInFacebook)).toBeVisible()
        await expect(page.locator(this.signInGoogle)).toHaveAttribute('src','https://static.bidgely.com/images/google-logo.svg')
        await expect(page.locator(this.signInFacebook)).toHaveAttribute('src','https://static.bidgely.com/images/facebook-logo.svg',)
    }
    async footerAssertion(page){
        await expect(page.locator(this.footerUtilityName)).toHaveText('Bidgely Inc')
        await expect(page.locator(this.footerUtilityAddress)).toContainText('153 2nd St., Suite 102Los Altos, CA 94022United States')
        await expect(page.locator(this.footerTermsAndConditions)).toContainText('Terms and Conditions')
        await expect(page.locator(this.footerPrivacyPolicy)).toContainText('Privacy Policy')
    }
    async googleLogin(page,username,password){
        const googleSignUp = page.waitForEvent('popup');
        await page.locator(this.signInGoogle).click()
        const googleSignUpPage = await googleSignUp;
        await googleSignUpPage.locator(this.gmailUsername).fill(username)
        await googleSignUpPage.locator(this.googleUsernameNext).click()
        await googleSignUpPage.locator(this.googlePassword).fill(password)
        await googleSignUpPage.locator(this.googlePasswordNext).click()
        test.setTimeout(12000)
        await expect.soft(page.locator(this.postLoginLogo)).toBeVisible()
        await expect.soft(page.locator(this.postLoginLogo)).toHaveAttribute("src","https://static.bidgely.com/ev-telematics/powershift-logo.png")
    }

    //enrollment flow -> confirm user detail page 
    async confirmUserDetail(page,userDetail){
        await page.waitForTimeout(6000);
        await expect.soft(page.locator(this.sicmFirstName)).toHaveValue(userDetail.firstName)
        await expect(page.locator(this.sicmLastName)).toHaveValue(userDetail.lastName)
        await expect(page.locator(this.sicmEmail)).toHaveValue(userDetail.email)
        await expect(page.locator(this.sicmEmail)).toBeDisabled()
        // await expect(page.locator(this.sicmAccoutId)).toBeEmpty()
        await expect(page.locator(this.sicmZipCode)).toBeEmpty()
        await page.locator(this.sicmZipCode).fill(userDetail.zipcode)
        await expect(page.locator(this.sicmTCconfirmSection)).toBeVisible()
        await expect(page.locator(this.sicmAcceptedTermsAndCondition)).not.toBeChecked()
        await page.locator(this.sicmAcceptedTermsAndCondition).click()
        await page.locator(this.sicmSubmit).click()
    }
    async fillHomeAddress(page,userHomeDetail){
        await page.waitForTimeout(6000);
        await page.locator(this.mapSearchIcon).click();
        await page.waitForTimeout(8000);
        await page.locator(this.mapSearchIcon).click();
        await page.getByPlaceholder('Search for your address...').fill(userHomeDetail.userHomeAddress);
        await page.getByText(userHomeDetail.userHomeAddress).click();
        await page.locator(this.mapSetHomeAddressbtn).click();
        await page.locator(this.setHomeAddressNextBtn).click();
        await page.waitForTimeout(4000)
    }
    async enrollNow(page){
        await page.locator(this.cpeenrollNowBtn).click()
        await page.waitForTimeout(3000)
    }
    async permissionPage(page){
        await expect.soft(page.locator(this.mandatoryPermissionTitle)).toHaveText('MANDATORY PERMISSION')
        await expect.soft(page.locator(this.locationTitle)).toHaveText('Location')
        await expect.soft(page.locator(this.vehicleInfoTitle)).toHaveText('Vehicle Information')
        await expect.soft(page.locator(this.EVChargeInfoTitle)).toHaveText('EV Battery Information')
        await expect.soft(page.locator(this.odometerTitle)).toHaveText('Odometer')
        await expect.soft(page.locator(this.optionalPermisionTitle)).toHaveText('OPTIONAL PERMISSION')
        await expect.soft(page.locator(this.startStopChargingTitle)).toHaveText('Start/Stop charging')
        await expect.soft(page.locator(this.startStopChargeAllowCheckbox)).toBeChecked()
        // await page.locator(this.permissionContinueBtn).click()
        await page.waitForTimeout(4000)
    }
    async smartCarConnection(page,smartcarCred){
        const smartCarConnection = page.waitForEvent('popup');
        await page.locator(this.permissionContinueBtn).click()
        const connectToSmartCar = await smartCarConnection;
        await connectToSmartCar.locator(this.smartCarContinueBtn).click()
        await page.waitForTimeout(3000)
        await connectToSmartCar.locator(this.smartCarSearch).fill(smartcarCred.vehicleName)
        await page.waitForTimeout(3000)
        await connectToSmartCar.locator(`#${smartcarCred.vehicleName}`).click()
        // await connectToSmartCar.locator(this.smartCarBack).click()
        await page.locator(2000)
        await connectToSmartCar.locator(this.smartCarUsername).fill(smartcarCred.smartCarUsername)
        await connectToSmartCar.locator(this.smartCardPassword).fill(smartcarCred.smartCarPassword)
        await connectToSmartCar.locator(this.smartCarSignInBtn).click()
        await connectToSmartCar.locator(this.smartCarApprovalBtn).click()
        await page.waitForTimeout(6000)
        await expect.soft(page.locator(this.evConnectionSuccessMsg)).toHaveText('Well Done! You have successfully connected your EV.')
        await expect.soft(page.locator(this.evWelComeMsg)).toContainText('Welcome,')
        await page.locator(this.evStartBtn).click()
        await page.waitForTimeout(3000)
    }
    async introCard(page){
        await expect.soft(page.locator(this.introMsgCard)).toBeVisible()
        await page.locator(this.introSkipBtn).click()
    }

    async disconnectEV(page){
        await page.locator(this.settingBtn).click()
        await page.waitForTimeout(4000)
        await page.locator(this.chargePreferencesBtn,{ name: ' Charging Preferences' }).click()
        await page.locator(this.vehicleDisconnectBtn).click()
        await page.waitForTimeout(3000)
        // await page.locator(this.confirmDisconnect,{ name: 'YES' }).click()
        await page.getByRole('button', { name: 'YES' }).click()
        await page.waitForTimeout(3000)
        await expect(page.locator(this.disconnectSuccessMsg)).toHaveText('You have successfully disconnected your EV.')
    }

     async deleteUserIfMailExist(request,config,userMailId){
        const objApiResponse = new ApiResponse()
        let mailExist = await objApiResponse.mailExistenceCheck(request,config, userMailId)
        if(mailExist.error){
            console.log("user with mail id not found")
        }else{
            await objApiResponse.deleteUser(request,config,mailExist.payload.uuid)
            console.log("user deleted")
        }
    }

    async evConnectionCheck(request,config,userMailId){
        const objApiResponse = new ApiResponse()
        let vehicleIds
        let mailExist = await objApiResponse.mailExistenceCheck(request,config, userMailId) 
        // console.log("mailExist",  mailExist.)
        if(mailExist.error){
            console.log("no user with mail")
        }else{
            vehicleIds = await objApiResponse.vehicleCheck(request, config, mailExist.payload.uuid)
            console.log("vehicleIds",vehicleIds)
        }
        return vehicleIds
    }
    async logout(page){
        await page.locator(this.logoutbtn).click()
        await page.locator(this.logoutConfirm).click()
    }
}
export default LoginPage;
