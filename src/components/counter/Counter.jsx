import React from "react";
import { useState } from "react";



function Counter(){
    let [count, setCount]=useState(0);

    function handleClick(){
        setCount(count+1);
    }

    return(
        <>
            <button  onClick={handleClick}>total clicks: {count} </button>
        </>
    )
}

export default Counter;