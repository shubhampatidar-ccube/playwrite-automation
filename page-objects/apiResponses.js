class ApiResponse {
    //access token 
    async getAccessToken(request,apiData){
        const accessToken = await request.get(`${apiData.powerShiftApiUrl}oauth/token?grant_type=client_credentials&scope=all`,{
            form:{
                username : apiData.authenticationUsername,
                password: apiData.authenticationPassword,
            }
        })
        const content = await accessToken.json()
        const {access_token} = content 
        return access_token
    }

    async mailExistenceCheck(request,apiData,emailId){
        let access_token = await this.getAccessToken(request,apiData)
        console.log("access_token inside mailExist",access_token)
        const mailExist = await request.get(`${apiData.powerShiftApiUrl}/v2.0/pii/users/pilot/10058/email/${emailId}`,{
            headers : {
                'content-type': apiData.applicationJson,
                 authorization : `Bearer ${access_token}`
            }
        })
        const mailExisted = await mailExist.json()
        console.log("user mail data",mailExisted)
        return mailExisted
    }
    async deleteUser(request,apiData,uuid){
        let access_token = await this.getAccessToken(request,apiData)
        let deleteUserUrl = `${apiData.deleteUserApiUrl}deleteuserdata/v1/users/${uuid}?deletionReason=NO_CONSENT`
        const deleteUser = await request.delete(`${deleteUserUrl}`,{
            headers:{
                authorization:`Bearer ${access_token}`
            }
        })
        console.log("deleteUser",await deleteUser.json()) 
    }
    async vehicleCheck(request,apiData, uuid){
        let access_token = await this.getAccessToken(request,apiData)
        let vehicleAttached = await request.get(`${apiData.powerShiftApiUrl}/v2.0/telematics/users/${uuid}/vehichleIds`,{
            headers:{
                'content-type': apiData.applicationJson,
                authorization:`Bearer ${access_token}`
            }
        })
        let vid =await vehicleAttached.json()
        return vid;
    }
    async programDetails(request, apiData, uuid){
        let access_token = await this.getAccessToken(request,apiData)
        let programEnrolled = await request.get(`${apiData.powerShiftApiUrl}/v2.0/telematics/users/${uuid}/enrolled-manage-charging-programs`,{
            headers:{
                'content-type': apiData.applicationJson,
                authorization:`Bearer ${access_token}`
            }
        })
        let res = JSON.parse(programEnrolled.payload[0].jsonPayload);
        return res
    }
}
export default ApiResponse;
