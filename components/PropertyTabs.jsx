"use client"

import { useState } from "react"

export default function PropertyTabs({setType}) {

 const [active,setActive] = useState("buy")

 const handleClick = (type)=>{
   setActive(type)
   setType(type)
 }

 return (

  <div className="tabs">

   <button
    onClick={()=>handleClick("buy")}
    className={active==="buy"?"active":""}
   >
    Buy
   </button>

   <button
    onClick={()=>handleClick("rent")}
    className={active==="rent"?"active":""}
   >
    Rent
   </button>

   <button
    onClick={()=>handleClick("newlaunch")}
   >
    New Launch
   </button>

   <button
    onClick={()=>handleClick("commercial")}
   >
    Commercial
   </button>

  </div>

 )

}