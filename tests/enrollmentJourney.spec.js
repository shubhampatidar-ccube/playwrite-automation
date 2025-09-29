const { test, request } = require('@playwright/test')
import LoginPage from '../page-objects/loginPage'
import userDetail  from  '../test-data/dev/user.json'
import config from '../test-config/dev.json'
import ApiResponse from '../page-objects/apiResponses';

let page;
const objLoginPage = new LoginPage()
const objApiResponses = new ApiResponse()
test.beforeAll(async ({ browser,request })=>{
    page = await browser.newPage();
    // await page.goto(config.powerShiftUrl)
})

test.describe('Enrollment Journey',() => {
    test('Disconnect EV if its connected', async ({request})=>{
        let vehicleID = await objLoginPage.evConnectionCheck(request, config, userDetail.username)
        console.log("vehicleID", vehicleID)
        if(vehicleID && vehicleID.payload.length !== 0){
         await objLoginPage.googleLogin(page, userDetail.username, userDetail.password)
         await page.waitForTimeout(4000)
         await page.locator('div:nth-child(1) > div > button').click()
         await objLoginPage.disconnectEV(page)
         await objLoginPage.logout(page)
        }
        await objLoginPage.deleteUserIfMailExist(request, config, userDetail.username)
    })
    test('Landing page assertion',async () => {
        await objLoginPage.landingPage(page)
        await objLoginPage.footerAssertion(page)
    })
    test('User enrollment using google sign in ', async () => {
        await objLoginPage.googleLogin(page,userDetail.username, userDetail.password)
        await objLoginPage.confirmUserDetail(page,userDetail)
        await objLoginPage.fillHomeAddress(page,userDetail)
        await objLoginPage.enrollNow(page)
        await objLoginPage.permissionPage(page)
        await objLoginPage.smartCarConnection(page,userDetail)
        await objLoginPage.introCard(page)
    })
    test.only('Reward Tracker eligible Reward and availble strike count based on enrollment date', async ({request}) => {
        let uuid = "472c6fff-ac9b-4baf-9e52-a8f5e5134415"
        let access_token = "d9ae051d-f4ed-4701-a8bf-ba4f7cbb5a7c"
        const response = await request.get(`https://berdevapi.bidgely.com/v2.0/telematics/users/${uuid}/enrolled-manage-charging-programs`,{
            headers:{
                'content-type': `application/json`,
                authorization:`Bearer ${access_token}`
            }
        })
        const json = await response.json()
        const programDetails = JSON.stringify(json.payload, ['userParticipationStartDate'])

        
        console.log("Output is " + programDetails)
        // let programData = objApiResponses.programDetails(request,config,uuid)
        // console.log("Output is "+programData.userParticipationStartDate)
        // page.waitForTimeout(10000)
    })
    test("Disconnect EV and Delete User",async({request})=>{
        let vehicleID = await objLoginPage.evConnectionCheck(request,config, userDetail.username)
        console.log("vehicleID", vehicleID)
        if(vehicleID.length !== 0){
         await objLoginPage.disconnectEV(page)
        }
        await objLoginPage.deleteUserIfMailExist(request, config, userDetail.username)
    })
})