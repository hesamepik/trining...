const setcooki=(data)=>{
 document.cookie=`accessToken=${data.data.accessToken }`
}



const getcookie=(name)=>{
    const value = document.cookie
    .split("; ")
    .find(row => row.startsWith(name + "="));
  return value ? value.split("=")[1] : null;
}


export {setcooki,getcookie}

