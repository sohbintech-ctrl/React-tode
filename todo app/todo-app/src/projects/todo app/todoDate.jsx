import {useEffect, useState} from "react";
export const TodoDate=()=>{
    const[datetime,SetDateTime]=useState("");
    
    useEffect(()=>{
        const interval=setInterval(()=>{
          const now=new Date();
          const formattedDate=now.toLocaleDateString();
          const formattedTime=now.toLocaleTimeString();
      
          SetDateTime(`${formattedDate}-${formattedTime}`)
        },1000);
        return()=>clearInterval(interval);
      },[]);
    return <h2 className="datetime">{datetime}</h2>;
}