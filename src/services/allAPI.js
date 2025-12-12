

import commonAPI from "./commonAPI"
import serverURL from "./serverURL"

// register api-auth component
export const registerAPI= async(reqBody)=>{
   return await commonAPI("POST",`${serverURL}/register`,reqBody)


}



// login api
