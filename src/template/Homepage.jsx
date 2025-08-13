import React, { useEffect, useState } from 'react'
import { getprofile } from './send'

 function Homepage() {
const [profile, setprofile]=useState()
useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getprofile();
setprofile(data)
      } catch (err) {
          console.log(data)
        console.error(err);
      }
    };
    fetchProfile();
  }, []);
  console.log(profile)
  return (

    <div>Homepage</div>
  )
}

export default Homepage