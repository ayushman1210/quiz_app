
import { useState,useRef } from "react";


export const usetimer=(maxtime:number)=>{
    const [time,settime]=useState(20); 
    const  inter=useRef<NodeJS.Timeout>();

    const settimer=()=>{
        settime(maxtime); 
         inter.current=setInterval(()=>{
        settime(prev => prev-1);
        },1000);
    }

       const cleartimer=()=>{
        clearInterval(inter.current)
       }
       
    return {
        time,settimer,cleartimer
    }
}


