
import { addTodata } from "./redux/loginSlice";
import { publicRequest, verifyRequest } from "./Axiospage";

async function signupData(data){
try{
const a=await publicRequest.post('/futura/uploadData',data)
console.log(">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>",a);
return a.data
}catch(err){

}
}

async function  loginData(data,dispatch) {
    try{
const logedData=await publicRequest.post('/login/loggedData',data)
dispatch(addTodata(logedData.data))
console.log("login final answer",logedData.data.message);
return logedData.data.message
    }catch(err){
console.log("error message",err.response.data);
return err.response.data
    }
}

async function getProfile(id) {
    try{
const getData=await verifyRequest.get(`/futura/getSingleDataById/${id}`)
console.log(getData.data);
return getData.data
    }catch(err){
return err.response.data
    }
}

export {signupData,loginData,getProfile}