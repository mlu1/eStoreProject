import React from "react";

function Header(){
    console.log("Header Component Rendered")
    const hStyle={
        border:'2px solid skyblue',
        textAlign:'center',
        color:'blue',
        width:'100%'
    }
    return(
        <div>
            <h4 style={hStyle}>Display header Section</h4>
        </div>
    )
}
export default React.memo(Header);