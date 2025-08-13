import axios from "axios"
import { getcookie } from "./setcooki"

const send = async ({ mobile }) => {
    const x = axios.post("http://localhost:3400/auth/send-otp",{mobile})
    return x
}


const sendcode = async ({ mobile,code }) => {
    const x = axios.post("http://localhost:3400/auth/check-otp",{mobile,code})
    return x
}


const getprofile = async () => {
    const token = getcookie("accessToken");
    console.log(token);
    const res = await axios.get("http://localhost:3400/user/whoami", {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res;
  };
  
  export{sendcode,getprofile,send}
  
  