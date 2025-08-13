import React, { useState } from 'react'
import { send } from '../template/send.js'
import Cheakotp from './Cheakotp.jsx'
function Sendotp() {
    const [mobile,setmobile]=useState("")
   
    const [step,setstep]=useState("1")
    const submit = async()=>{

        const res=await send({mobile})
        console.log(res)
        {res ? setstep(2) : <h1>khata</h1>}
    }
    return (
        <div>
<input type='number' name='mobile' value={mobile}   onChange={(e)=>{setmobile(e.target.value)}}></input>
<button onClick={submit}>submit</button>

{step===2 ? <Cheakotp mobile={mobile}  /> : <h1>khata</h1>}


    </div>
  )
}

export default Sendotp