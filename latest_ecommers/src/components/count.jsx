import { useState } from "react";
function Count(){
    const[count,setCount]=useState(0);
    return(
        <>
        <p>count</p>
        <h1>{count}</h1>

        <button onClick={()=>setCount(count+1)}>onClick</button>
        <button onClick={() => setCount(Math.max(0, count - 1))}>-</button>
        <button onClick={() => setCount(0)}>reset</button>
        </>
    )

}
export default Count;