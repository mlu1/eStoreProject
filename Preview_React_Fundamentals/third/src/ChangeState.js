import React from "react";

function ChangeState(props){
    console.log("ChangeState Component Rendered");
    const btnStyle={
        padding:'10px',
        fontSize:'16px',
        marginTop:'10px'
    }
    
    return(
        <div>
            <button  style={btnStyle} onClick={props.click}>{props.caption}</button>
        </div>
    )
}

export default React.memo(ChangeState);
