import React, { useState } from 'react'
import { sendcode } from './send'
import Homepage from './Homepage'
import { setcooki } from './setcooki'
function Cheakotp({mobile}) {
    const [step,setstep]=useState("1")
    const [code,setcode]=useState("")
    const submit = async()=>{

        const res=await sendcode({mobile,code})
        console.log(res)
        if(res){

            setcooki(res)
        }
        {res ? setstep(2) : <h1>khata</h1>}
    }
  return (
    <>
    <input type='number' name='code' value={code}   onChange={(e)=>{setcode(e.target.value)}}></input>
    <button onClick={submit}>submit</button>
    {step===2 ? <Homepage/> : <h1>khata</h1>}
    </>
  )
}
  export default Cheakotp