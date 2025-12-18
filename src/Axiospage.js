import axios from "axios"

let Url="http://localhost:3000"
 const persisted = JSON.parse(localStorage.getItem('persist:alekhproject'));
  const loggedInfo = JSON.parse(persisted.loggedInfo);
 let token = loggedInfo?.token;

console.log("token in local storage",token);

export let publicRequest=axios.create({
    baseURL:Url
})

export let verifyRequest=axios.create({
    baseURL:Url,
    headers:{token:token}
})