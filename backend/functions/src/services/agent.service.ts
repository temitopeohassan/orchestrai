
import axios from "axios";

export const callAgent = async (endpoint:string, payload:any)=>{
  const res = await axios.post(endpoint, payload, {timeout:10000});
  return res.data;
};
