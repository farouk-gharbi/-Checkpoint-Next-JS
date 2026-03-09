"use client"
import { useState } from "react"

const Counter =()=> {


    const [count , setCount] = useState(0)
    return (
         <div className="Counter">
            <button className="walid" onClick={()=> setCount(count - 1)}>-</button>
            <span>{count}</span>
            <button className="+" onClick={()=> setCount(count +1 )}>+</button>
            
         </div>
    )
}
export default Counter  