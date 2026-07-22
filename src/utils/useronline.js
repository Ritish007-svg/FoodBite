import { useEffect, useState } from "react"

const UseOnline=()=>
{
  const [online,setonline]=useState(true);
  //check if user is online or offline
  useEffect(()=>
    {
      window.addEventListener("online",()=>
      {
        setonline(true);
      })

      window.addEventListener("offline",()=>
      {
        setonline(false);
      })
    },[])

    return online;
  //return boolean
}

export default UseOnline;