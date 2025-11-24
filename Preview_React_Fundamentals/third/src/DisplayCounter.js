import React from  'react'

function DisplayCounter({props}){
    console.log("DisplayCounter Component Rendered")
    return(
        <div>
            <h2>Counter Value: {props.counter}</h2>
        </div>
    )
}

export default React.memo(DisplayCounter);